import { defineBackend } from "@aws-amplify/backend";
import { Stack } from "aws-cdk-lib";
import { Rule } from "aws-cdk-lib/aws-events";
import { LambdaFunction } from "aws-cdk-lib/aws-events-targets";
import { Effect, PolicyStatement } from "aws-cdk-lib/aws-iam";
import { auth } from "./auth/resource";
import { data } from "./data/resource";
import { storage } from "./storage/resource";
import { buildStatus } from "./functions/build-status/resource";
import { publishPost } from "./functions/publish-post/resource";

const backend = defineBackend({
  auth,
  data,
  storage,
  publishPost,
  buildStatus,
});

/* ------------------------------------------------------------------------ *
 * Auth hardening — neither switch is exposed by defineAuth.
 * ------------------------------------------------------------------------ */

const { cfnUserPool, cfnIdentityPool } = backend.auth.resources.cfnResources;

// Staff accounts are created by a site-admin. A CMS must never accept public
// registrations, so self-signup is closed at the user-pool level rather than
// merely hidden in the UI.
cfnUserPool.adminCreateUserConfig = {
  allowAdminCreateUserOnly: true,
};

// Nothing in this backend is world-readable: published content is static and
// committed to the repo. Refusing unauthenticated identities removes the guest
// IAM role entirely rather than leaving it present but unused.
cfnIdentityPool.allowUnauthenticatedIdentities = false;

/* ------------------------------------------------------------------------ *
 * Point-in-time recovery. Free up to a 35-day window; neither of these tables
 * holds throwaway data, and a lost draft is a lost afternoon of writing.
 * ------------------------------------------------------------------------ */

for (const table of ["Post", "Asset"] as const) {
  backend.data.resources.cfnResources.amplifyDynamoDbTables[
    table
  ].pointInTimeRecoveryEnabled = true;
}

/* ------------------------------------------------------------------------ *
 * publish-post: reads the post and its assets, pulls the images, commits.
 *
 * Gen 2 does not auto-grant cross-resource IAM to a function wired as a
 * custom-mutation handler, so every permission is explicit.
 * ------------------------------------------------------------------------ */

const postTable = backend.data.resources.tables.Post;
const assetTable = backend.data.resources.tables.Asset;
const bucket = backend.storage.resources.bucket;

const publishLambda = backend.publishPost.resources.lambda;

publishLambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ["dynamodb:GetItem", "dynamodb:Query", "dynamodb:UpdateItem"],
    resources: [
      postTable.tableArn,
      `${postTable.tableArn}/index/*`,
      assetTable.tableArn,
      `${assetTable.tableArn}/index/*`,
    ],
  })
);

// Scoped to the library prefix rather than the whole bucket — the function has
// no business reading anything else.
publishLambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ["s3:GetObject"],
    resources: [`${bucket.bucketArn}/blog-assets/*`],
  })
);

backend.publishPost.addEnvironment("POST_TABLE_NAME", postTable.tableName);
backend.publishPost.addEnvironment("ASSET_TABLE_NAME", assetTable.tableName);
backend.publishPost.addEnvironment("STORAGE_BUCKET_NAME", bucket.bucketName);

/* ------------------------------------------------------------------------ *
 * build-status: settles PUBLISHING posts once Amplify Hosting finishes.
 * ------------------------------------------------------------------------ */

const buildStatusLambda = backend.buildStatus.resources.lambda;

buildStatusLambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ["dynamodb:Query", "dynamodb:UpdateItem"],
    resources: [postTable.tableArn, `${postTable.tableArn}/index/*`],
  })
);

// The deployment event carries no commit sha, so the function calls GetJob to
// recover it. Wildcarded because the Hosting app lives outside this stack and
// naming its ARN here would couple the two deployments.
buildStatusLambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ["amplify:GetJob"],
    resources: ["*"],
  })
);

backend.buildStatus.addEnvironment("POST_TABLE_NAME", postTable.tableName);

// Attached to the data stack so the rule and the function it targets deploy
// together; a standalone stack would create a cross-stack cycle.
new Rule(Stack.of(buildStatusLambda), "AmplifyDeploymentStatusRule", {
  description:
    "Settles Ātman Yoga blog posts once their Amplify Hosting build finishes",
  eventPattern: {
    source: ["aws.amplify"],
    detailType: ["Amplify Deployment Status Change"],
  },
  targets: [new LambdaFunction(buildStatusLambda)],
});

export default backend;
