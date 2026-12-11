import { DeleteObjectsCommand, GetObjectCommand, NoSuchKey, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { db } from "./db.ts";

// Neon Object Storage. Keys, address and region come from the AWS_ variables that "neon deploy" writes.
const Bucket = "uploads";
const g = globalThis as { s3?: S3Client };
function s3() {
  // Without this, the client would quietly try Amazon instead
  if (!process.env.AWS_ENDPOINT_URL_S3) throw new Error("Photo storage is not set up: AWS_ENDPOINT_URL_S3 is missing");
  return (g.s3 ??= new S3Client({ forcePathStyle: true }));
}

export const MAX_PHOTO = 4_000_000;

/** Stores a JPG, PNG or WebP and returns its address, or null for anything else. The bytes decide, not the file name. */
export async function savePhoto(b: Buffer) {
  const type = b.toString("hex", 0, 3) === "ffd8ff" ? "image/jpeg" : b.toString("hex", 0, 8) === "89504e470d0a1a0a" ? "image/png" : b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP" ? "image/webp" : null;
  if (!type || b.length > MAX_PHOTO) return null;
  // The record comes first, so a file can never exist that clearPhotos does not know about
  const { id } = await db.photo.create({ data: {} });
  await s3().send(new PutObjectCommand({ Bucket, Key: id, Body: b, ContentType: type }));
  return `/media/${id}`;
}

export async function readPhoto(id: string) {
  try {
    const r = await s3().send(new GetObjectCommand({ Bucket, Key: id }));
    return { type: r.ContentType!, body: r.Body!.transformToWebStream() };
  } catch (e) {
    if (e instanceof NoSuchKey) return null;
    throw e;
  }
}

/** Deletes photos added over a day ago that nothing uses. The database refuses to delete one that is in use. */
export async function clearPhotos() {
  const none = { none: {} };
  const unused = await db.photo.findMany({ where: { createdAt: { lt: new Date(Date.now() - 864e5) }, listings: none, stories: none, lenders: none, videos: none }, select: { id: true }, take: 1000 });
  if (!unused.length) return;
  const ids = unused.map((p) => p.id);
  await db.photo.deleteMany({ where: { id: { in: ids } } });
  const { Errors } = await s3().send(new DeleteObjectsCommand({ Bucket, Delete: { Objects: ids.map((Key) => ({ Key })) } }));
  if (Errors?.length) console.error("Files left in the bucket", Errors.map((e) => e.Key));
}
