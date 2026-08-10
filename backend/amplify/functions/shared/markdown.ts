import type { PostRecord } from "./types";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_BODY_BYTES = 100 * 1024;

export class ValidationError extends Error {}

/**
 * Frontmatter values are emitted as double-quoted YAML scalars whenever they
 * could otherwise be misread — a title containing a colon is the common case,
 * and the four existing posts already include one ("Yoga Nidra : dormir…").
 */
function yamlScalar(value: string): string {
  const needsQuoting = /[:#\-?*&!|>'"%@`{}[\],]/.test(value) || /^\s|\s$/.test(value);
  if (!needsQuoting) return value;
  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

export function validatePost(post: PostRecord, existingSlugs: string[]) {
  if (!SLUG_RE.test(post.slug)) {
    throw new ValidationError(
      `Le slug « ${post.slug} » doit être en minuscules, sans accents, mots séparés par des tirets.`
    );
  }
  if (existingSlugs.includes(post.slug)) {
    throw new ValidationError(
      `Un article publié utilise déjà le slug « ${post.slug} ».`
    );
  }
  for (const field of ["title", "date", "dateLabel", "readTime", "excerpt"] as const) {
    if (!post[field] || String(post[field]).trim() === "") {
      throw new ValidationError(`Le champ « ${field} » est obligatoire.`);
    }
  }
  const body = post.bodyMarkdown ?? "";
  if (body.trim() === "") {
    throw new ValidationError("L'article est vide.");
  }
  if (Buffer.byteLength(body, "utf8") > MAX_BODY_BYTES) {
    throw new ValidationError("L'article dépasse la taille maximale de 100 Ko.");
  }
}

/**
 * Builds the .mdx file. The body is authored as Markdown, never free MDX — a
 * compromised contributor session must not be able to inject JSX that then
 * executes inside the build.
 */
export function buildMdx(post: PostRecord): string {
  const frontmatter = [
    "---",
    `title: ${yamlScalar(post.title)}`,
    `slug: ${post.slug}`,
    `date: ${post.date}`,
    `dateLabel: ${yamlScalar(post.dateLabel)}`,
    `readTime: ${yamlScalar(post.readTime)}`,
    `excerpt: ${yamlScalar(post.excerpt)}`,
    "---",
  ].join("\n");

  // A bare `---` at the start of a body line would terminate the frontmatter
  // block early; the Markdown thematic break is written as `***` instead.
  const body = (post.bodyMarkdown ?? "").replace(/^---\s*$/gm, "***");

  return `${frontmatter}\n\n${body.trim()}\n`;
}

/** Image references the body actually uses, so unused uploads are not shipped. */
export function referencedImages(body: string): string[] {
  const out = new Set<string>();
  const md = /!\[[^\]]*\]\(([^)\s]+)/g;
  let m: RegExpExecArray | null;
  while ((m = md.exec(body)) !== null) out.add(m[1]);
  return [...out];
}
