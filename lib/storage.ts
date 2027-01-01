import crypto from "node:crypto";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const BUCKET_NAME = "projects";
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

function getS3Client() {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3;
  const region = process.env.AWS_REGION || "us-east-1";
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    throw new Error("Neon Object Storage environment variables are not configured.");
  }

  return new S3Client({
    region,
    endpoint,
    forcePathStyle: true,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });
}

export async function uploadProjectImage(file: File): Promise<string> {
  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    throw new Error("Unsupported image type. Please upload JPEG, PNG, WebP, or AVIF.");
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image is too large. Maximum size is 10 MB.");
  }

  const endpoint = process.env.AWS_ENDPOINT_URL_S3!.replace(/\/$/, "");
  const key = `uploads/${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;
  const body = Buffer.from(await file.arrayBuffer());

  const s3 = getS3Client();
  await s3.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: body,
      ContentType: file.type,
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  return `${endpoint}/${BUCKET_NAME}/${key}`;
}
