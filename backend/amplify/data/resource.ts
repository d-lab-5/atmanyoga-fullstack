import { type ClientSchema, a, defineData } from "@aws-amplify/backend";

/**
 * Blog CMS data model.
 *
 * There is deliberately NO public authorization anywhere in this schema — no
 * allow.guest(), no allow.public(), no API key. Published posts are committed
 * to the repo as MDX and rendered statically at build time, so the Gatsby build
 * reads nothing from AppSync and nothing here needs to be world-readable.
 * Every operation requires an authenticated staff user.
 *
 * Relationships follow the house convention: a scalar foreign key plus a
 * secondary index, not hasMany/belongsTo.
 */
const schema = a.schema({
  PostStatus: a.enum([
    "DRAFT",
    "PUBLISHING",
    "PUBLISHED",
    "PUBLISH_FAILED",
    "UNPUBLISHED",
  ]),

  PublishResult: a.customType({
    ok: a.boolean().required(),
    status: a.string().required(),
    commitSha: a.string(),
    message: a.string(),
  }),

  Post: a
    .model({
      // Frontmatter — these six mirror the existing MDX files exactly, so
      // gatsby-node.js and templates/blog-post.jsx need no changes.
      title: a.string().required(),
      slug: a.string().required(),
      date: a.date().required(),
      dateLabel: a.string().required(),
      readTime: a.string().required(),
      excerpt: a.string().required(),

      bodyMarkdown: a.string(),
      coverAssetId: a.id(),

      status: a.ref("PostStatus").required(),

      // Stamped from the Cognito identity; drives the owner authorization rule.
      authorSub: a.string().required(),
      authorName: a.string(),

      // Publish bookkeeping, written by the publish-post and build-status
      // Lambdas rather than by the client.
      commitSha: a.string(),
      amplifyJobId: a.string(),
      publishError: a.string(),
      publishedAt: a.datetime(),
    })
    .authorization((allow) => [
      allow.ownerDefinedIn("authorSub"),
      allow.group("blog-admin"),
      allow.group("site-admin"),
    ])
    // Slug uniqueness is checked on publish; the index keeps that a Query
    // rather than a full table Scan as the post count grows.
    .secondaryIndexes((index) => [index("slug")]),

  Asset: a
    .model({
      s3Key: a.string().required(),
      filename: a.string().required(),
      contentType: a.string().required(),
      width: a.integer(),
      height: a.integer(),
      sizeBytes: a.integer(),

      // Required, not optional. Once authoring leaves code review this is the
      // only thing keeping the published site accessible.
      alt: a.string().required(),
      caption: a.string(),

      uploadedBySub: a.string().required(),
      uploadedAt: a.datetime().required(),

      // Contributors cannot delete from S3 (a shared prefix cannot express
      // "delete only your own"), so they archive instead and a blog-admin reaps.
      archived: a.boolean(),
    })
    .authorization((allow) => [
      allow.ownerDefinedIn("uploadedBySub"),
      allow.group("blog-admin"),
      allow.group("site-admin"),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: "userPool",
  },
});
