import { createSign } from "node:crypto";

/**
 * Minimal GitHub App client — enough to mint an installation token and write a
 * single atomic commit. A GitHub App rather than a PAT: nothing to rotate, and
 * the blast radius is one repository.
 */

const API = "https://api.github.com";

function base64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

/** App JWTs are short-lived and signed RS256 with the App's private key. */
function appJwt(appId: string, privateKey: string): string {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64url(
    JSON.stringify({ iat: now - 60, exp: now + 9 * 60, iss: appId })
  );
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${payload}`);
  const signature = base64url(signer.sign(privateKey.replace(/\\n/g, "\n")));
  return `${header}.${payload}.${signature}`;
}

async function gh<T>(
  token: string,
  path: string,
  init?: { method?: string; body?: unknown }
): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    method: init?.method ?? "GET",
    headers: {
      authorization: `Bearer ${token}`,
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      "content-type": "application/json",
      "user-agent": "atmanyoga-publish-bot",
    },
    body: init?.body ? JSON.stringify(init.body) : undefined,
  });
  if (!res.ok) {
    throw new Error(`GitHub ${init?.method ?? "GET"} ${path} -> ${res.status}: ${await res.text()}`);
  }
  return (await res.json()) as T;
}

export async function installationToken(
  appId: string,
  privateKey: string,
  installationId: string
): Promise<string> {
  const jwt = appJwt(appId, privateKey);
  const out = await gh<{ token: string }>(
    jwt,
    `/app/installations/${installationId}/access_tokens`,
    { method: "POST" }
  );
  return out.token;
}

export interface FileToCommit {
  /** Repo-relative path, e.g. packages/web/src/content/blog/foo.mdx */
  path: string;
  content: Buffer | string;
}

/**
 * Writes every file in ONE commit via the Git Data API.
 *
 * The Contents API would need one request per file and would produce one
 * commit each — which on a repo wired to Amplify Hosting means N builds racing
 * each other. Blobs -> tree -> commit -> ref is one commit, one build.
 */
export async function commitFiles(opts: {
  token: string;
  owner: string;
  repo: string;
  branch: string;
  message: string;
  files: FileToCommit[];
  deletions?: string[];
}): Promise<string> {
  const { token, owner, repo, branch, message, files, deletions = [] } = opts;
  const base = `/repos/${owner}/${repo}`;

  const ref = await gh<{ object: { sha: string } }>(
    token,
    `${base}/git/ref/heads/${branch}`
  );
  const headSha = ref.object.sha;

  const headCommit = await gh<{ tree: { sha: string } }>(
    token,
    `${base}/git/commits/${headSha}`
  );

  const tree: Array<Record<string, unknown>> = [];

  for (const file of files) {
    const isBuffer = Buffer.isBuffer(file.content);
    const blob = await gh<{ sha: string }>(token, `${base}/git/blobs`, {
      method: "POST",
      body: {
        content: isBuffer
          ? (file.content as Buffer).toString("base64")
          : (file.content as string),
        encoding: isBuffer ? "base64" : "utf-8",
      },
    });
    tree.push({ path: file.path, mode: "100644", type: "blob", sha: blob.sha });
  }

  // A null sha removes the path in the new tree.
  for (const path of deletions) {
    tree.push({ path, mode: "100644", type: "blob", sha: null });
  }

  const newTree = await gh<{ sha: string }>(token, `${base}/git/trees`, {
    method: "POST",
    body: { base_tree: headCommit.tree.sha, tree },
  });

  const commit = await gh<{ sha: string }>(token, `${base}/git/commits`, {
    method: "POST",
    body: {
      message,
      tree: newTree.sha,
      parents: [headSha],
      author: {
        name: "Ātman Yoga Bot",
        email: "bot@atmanyoga.yoga",
        date: new Date().toISOString(),
      },
    },
  });

  await gh(token, `${base}/git/refs/heads/${branch}`, {
    method: "PATCH",
    body: { sha: commit.sha, force: false },
  });

  return commit.sha;
}
