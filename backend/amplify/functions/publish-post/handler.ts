import type { AppSyncResolverEvent, AppSyncIdentityCognito } from "aws-lambda";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  GetCommand,
  QueryCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";
import { commitFiles, installationToken } from "../shared/github.js";
import { fetchAssets } from "../shared/images.js";
import {
  ValidationError,
  buildMdx,
  referencedImages,
  validatePost,
} from "../shared/markdown.js";
import { canActOnPost, type PostRecord, type PublishResult } from "../shared/types.js";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

const POST_TABLE = process.env.POST_TABLE_NAME!;
const ASSET_TABLE = process.env.ASSET_TABLE_NAME!;
const BUCKET = process.env.STORAGE_BUCKET_NAME!;
const GH_OWNER = process.env.GITHUB_OWNER!;
const GH_REPO = process.env.GITHUB_REPO!;
const GH_BRANCH = process.env.GITHUB_BRANCH || "stage";

const CONTENT_DIR = "packages/web/src/content/blog";
const IMAGE_DIR = "packages/web/src/images/blog";

interface Args {
  id: string;
}

async function setStatus(id: string, fields: Record<string, unknown>) {
  const names: Record<string, string> = {};
  const values: Record<string, unknown> = {};
  const sets: string[] = [];
  for (const [k, v] of Object.entries(fields)) {
    names[`#${k}`] = k;
    values[`:${k}`] = v;
    sets.push(`#${k} = :${k}`);
  }
  await ddb.send(
    new UpdateCommand({
      TableName: POST_TABLE,
      Key: { id },
      UpdateExpression: `SET ${sets.join(", ")}`,
      ExpressionAttributeNames: names,
      ExpressionAttributeValues: values,
    })
  );
}

export const handler = async (
  event: AppSyncResolverEvent<Args>
): Promise<PublishResult> => {
  // Gen 2's JS pipeline resolver flattens the AppSync context, so fieldName is
  // top-level. The event.info path is kept as a fallback in case that reverts.
  const fieldName =
    event.info?.fieldName ??
    (event as unknown as { fieldName?: string }).fieldName;

  const identity = event.identity as AppSyncIdentityCognito | undefined;
  if (!identity?.sub) throw new Error("Unauthenticated");
  const sub = identity.sub;
  const groups = identity.groups || [];

  const { id } = event.arguments;

  const got = await ddb.send(
    new GetCommand({ TableName: POST_TABLE, Key: { id } })
  );
  const post = got.Item as PostRecord | undefined;
  if (!post) throw new Error("Article introuvable.");

  // AppSync authorized coarsely (any authenticated staff user); the precise
  // per-role rule is enforced here.
  if (!canActOnPost(groups, post, sub)) {
    throw new Error(
      "Vous ne pouvez publier que vos propres articles."
    );
  }

  try {
    // Slug uniqueness among *other* published posts, via the slug index.
    const clash = await ddb.send(
      new QueryCommand({
        TableName: POST_TABLE,
        IndexName: "postsBySlug",
        KeyConditionExpression: "slug = :slug",
        ExpressionAttributeValues: { ":slug": post.slug },
      })
    );
    const otherPublished = (clash.Items || [])
      .filter((i) => i.id !== id && i.status === "PUBLISHED")
      .map((i) => i.slug as string);

    validatePost(post, otherPublished);

    // Only ship images the body actually references — unused uploads stay in
    // the library rather than bloating the repo.
    const body = post.bodyMarkdown ?? "";
    const refs = referencedImages(body);
    const assetKeys: string[] = [];
    const rewrites = new Map<string, string>();

    for (const ref of refs) {
      if (!ref.startsWith("asset:")) continue; // external URLs pass through
      const assetId = ref.slice("asset:".length);
      const a = await ddb.send(
        new GetCommand({ TableName: ASSET_TABLE, Key: { id: assetId } })
      );
      const asset = a.Item as { s3Key: string; filename: string; alt?: string } | undefined;
      if (!asset) throw new ValidationError(`Image introuvable : ${assetId}`);
      if (!asset.alt || asset.alt.trim() === "") {
        throw new ValidationError(
          `L'image ${asset.filename} n'a pas de texte alternatif.`
        );
      }
      assetKeys.push(asset.s3Key);
      rewrites.set(ref, `../../images/blog/${post.slug}/${asset.filename}`);
    }

    const images = await fetchAssets(BUCKET, assetKeys);

    let finalBody = body;
    for (const [from, to] of rewrites) {
      finalBody = finalBody.split(from).join(to);
    }

    const mdx = buildMdx({ ...post, bodyMarkdown: finalBody });

    const token = await installationToken(
      process.env.GITHUB_APP_ID!,
      process.env.GITHUB_APP_PRIVATE_KEY!,
      process.env.GITHUB_INSTALLATION_ID!
    );

    const sha = await commitFiles({
      token,
      owner: GH_OWNER,
      repo: GH_REPO,
      branch: GH_BRANCH,
      message: `content(blog): publier "${post.title}"`,
      files: [
        { path: `${CONTENT_DIR}/${post.slug}.mdx`, content: mdx },
        ...images.map((img) => ({
          path: `${IMAGE_DIR}/${post.slug}/${img.filename}`,
          content: img.body,
        })),
      ],
    });

    await setStatus(id, { status: "PUBLISHING", commitSha: sha, publishError: null });

    return {
      ok: true,
      status: "PUBLISHING",
      commitSha: sha,
      message: "Article envoyé. La mise en ligne prend une à deux minutes.",
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    // A validation failure must not leave the post marked as publishing —
    // nothing was committed, so it goes back to being a draft.
    const isValidation = err instanceof ValidationError;
    await setStatus(id, {
      status: isValidation ? "DRAFT" : "PUBLISH_FAILED",
      publishError: message,
    });
    console.error(`[${fieldName}] publish failed for ${id}:`, message);
    return {
      ok: false,
      status: isValidation ? "DRAFT" : "PUBLISH_FAILED",
      message,
    };
  }
};
