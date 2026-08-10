import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";

const s3 = new S3Client({});

export interface FetchedImage {
  key: string;
  filename: string;
  body: Buffer;
}

async function streamToBuffer(body: unknown): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of body as AsyncIterable<Uint8Array>) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

/**
 * Pulls the assets a post actually references out of the library bucket.
 *
 * Resizing is deliberately NOT done here. gatsby-plugin-image already derives
 * every responsive variant (AVIF/WebP, multiple widths) from the committed
 * original at build time, so shrinking first would only throw away quality the
 * build wants. The guard that matters is the size cap below, which keeps a
 * 12 MP phone upload from bloating the repo.
 */
export async function fetchAssets(
  bucket: string,
  keys: string[],
  maxBytes = 4 * 1024 * 1024
): Promise<FetchedImage[]> {
  const out: FetchedImage[] = [];
  for (const key of keys) {
    const res = await s3.send(
      new GetObjectCommand({ Bucket: bucket, Key: key })
    );
    const body = await streamToBuffer(res.Body);
    if (body.byteLength > maxBytes) {
      throw new Error(
        `L'image ${key} pèse ${(body.byteLength / 1024 / 1024).toFixed(1)} Mo, au-delà de la limite de ${maxBytes / 1024 / 1024} Mo.`
      );
    }
    out.push({ key, filename: key.split("/").pop() || key, body });
  }
  return out;
}
