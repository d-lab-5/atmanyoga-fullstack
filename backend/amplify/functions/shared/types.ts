export type PostStatus =
  | "DRAFT"
  | "PUBLISHING"
  | "PUBLISHED"
  | "PUBLISH_FAILED"
  | "UNPUBLISHED";

export interface PostRecord {
  id: string;
  title: string;
  slug: string;
  date: string;
  dateLabel: string;
  readTime: string;
  excerpt: string;
  bodyMarkdown?: string;
  coverAssetId?: string;
  status: PostStatus;
  authorSub: string;
  authorName?: string;
  commitSha?: string;
}

export interface AssetRecord {
  id: string;
  s3Key: string;
  filename: string;
  contentType: string;
  alt: string;
  caption?: string;
}

export interface PublishResult {
  ok: boolean;
  status: PostStatus;
  commitSha?: string;
  message?: string;
}

export const BLOG_GROUPS = [
  "site-admin",
  "blog-admin",
  "blog-contributor",
] as const;

export const EDITOR_GROUPS = ["site-admin", "blog-admin"] as const;

/** A contributor may only act on their own post; editors may act on any. */
export function canActOnPost(groups: string[], post: PostRecord, sub: string) {
  if (groups.some((g) => (EDITOR_GROUPS as readonly string[]).includes(g))) {
    return true;
  }
  if (!groups.includes("blog-contributor")) return false;
  return post.authorSub === sub;
}
