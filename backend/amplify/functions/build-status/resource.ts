import { defineFunction } from "@aws-amplify/backend";

/**
 * Closes the loop on publishing.
 *
 * publish-post commits and leaves the Post at PUBLISHING; it cannot know
 * whether the resulting Amplify build succeeded. This function listens to
 * Amplify deployment-status events, maps the finished job back to the Post via
 * its commit sha, and settles the status.
 *
 * resourceGroupName: "data" — it writes the Post table.
 */
export const buildStatus = defineFunction({
  name: "build-status",
  entry: "./handler.ts",
  timeoutSeconds: 30,
  resourceGroupName: "data",
  environment: {
    // Only builds of the branch we publish to should settle a post.
    WATCH_BRANCH: "stage",
  },
});
