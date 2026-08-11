import { AmplifyClient, GetJobCommand } from "@aws-sdk/client-amplify";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  QueryCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";

const amplify = new AmplifyClient({});
const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

const POST_TABLE = process.env.POST_TABLE_NAME!;
const WATCH_BRANCH = process.env.WATCH_BRANCH || "stage";

/** EventBridge: "Amplify Deployment Status Change". */
interface AmplifyDeploymentEvent {
  detail: {
    appId: string;
    branchName: string;
    jobId: string;
    jobStatus: string;
  };
}

const SUCCESS = new Set(["SUCCEED", "SUCCEEDED"]);
const FAILURE = new Set(["FAILED", "CANCELLED"]);

export const handler = async (event: AmplifyDeploymentEvent) => {
  const { appId, branchName, jobId, jobStatus } = event.detail || {};

  if (branchName !== WATCH_BRANCH) return;
  if (!SUCCESS.has(jobStatus) && !FAILURE.has(jobStatus)) return;

  // The event carries no commit sha, so ask Amplify for the job's commitId —
  // that is the only reliable link back to the post we committed.
  const job = await amplify.send(
    new GetJobCommand({ appId, branchName, jobId })
  );
  const commitSha = job.job?.summary?.commitId;
  if (!commitSha) {
    console.warn(`[build-status] job ${jobId} has no commitId; nothing to settle`);
    return;
  }

  const found = await ddb.send(
    new QueryCommand({
      TableName: POST_TABLE,
      IndexName: "postsByCommitSha",
      KeyConditionExpression: "commitSha = :sha",
      ExpressionAttributeValues: { ":sha": commitSha },
    })
  );

  // Only posts still awaiting this build; a rebuild of an old commit must not
  // resurrect a post that was since unpublished.
  const pending = (found.Items || []).filter((i) => i.status === "PUBLISHING");
  if (pending.length === 0) return;

  const succeeded = SUCCESS.has(jobStatus);

  for (const post of pending) {
    await ddb.send(
      new UpdateCommand({
        TableName: POST_TABLE,
        Key: { id: post.id },
        UpdateExpression: succeeded
          ? "SET #s = :s, publishedAt = :now, amplifyJobId = :job REMOVE publishError"
          : "SET #s = :s, amplifyJobId = :job, publishError = :err",
        ExpressionAttributeNames: { "#s": "status" },
        ExpressionAttributeValues: succeeded
          ? {
              ":s": "PUBLISHED",
              ":now": new Date().toISOString(),
              ":job": jobId,
            }
          : {
              ":s": "PUBLISH_FAILED",
              ":job": jobId,
              ":err": `La construction du site a échoué (job ${jobId}).`,
            },
      })
    );
    console.log(
      `[build-status] ${post.id} -> ${succeeded ? "PUBLISHED" : "PUBLISH_FAILED"}`
    );
  }
};
