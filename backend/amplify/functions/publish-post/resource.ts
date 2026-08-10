import { defineFunction, secret } from "@aws-amplify/backend";

/**
 * Renders a Post to MDX, commits it plus its images to the repo, and lets the
 * ordinary Amplify build publish it.
 *
 * resourceGroupName: "data" co-locates this with the data stack so it can reach
 * the Post and Asset tables without a CloudFormation circular dependency.
 *
 * Requires three secrets before it can deploy:
 *   npx ampx sandbox secret set GITHUB_APP_ID
 *   npx ampx sandbox secret set GITHUB_INSTALLATION_ID
 *   npx ampx sandbox secret set GITHUB_APP_PRIVATE_KEY
 */
export const publishPost = defineFunction({
  name: "publish-post",
  entry: "./handler.ts",
  timeoutSeconds: 120,
  resourceGroupName: "data",
  environment: {
    GITHUB_APP_ID: secret("GITHUB_APP_ID"),
    GITHUB_INSTALLATION_ID: secret("GITHUB_INSTALLATION_ID"),
    GITHUB_APP_PRIVATE_KEY: secret("GITHUB_APP_PRIVATE_KEY"),
    // Not secrets — the commit target. `stage` is the integration branch that
    // Amplify Hosting builds; main is only ever updated by a promotion PR, so a
    // bot committing there would bypass staging entirely.
    GITHUB_OWNER: "d-lab-5",
    GITHUB_REPO: "atmanyoga-fullstack",
    GITHUB_BRANCH: "stage",
  },
});
