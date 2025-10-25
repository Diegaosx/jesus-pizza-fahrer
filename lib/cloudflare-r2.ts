import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3"

// Cloudflare R2 client configuration
const r2Client = new S3Client({
  region: "auto",
  endpoint: process.env.CLOUDFLARE_R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
  },
})

const BUCKET_NAME = process.env.CLOUDFLARE_R2_BUCKET_NAME!
const PUBLIC_URL = process.env.CLOUDFLARE_R2_PUBLIC_URL!
const FOLDER_NAME = "jezus-pizza-fahrer"

export interface UploadResult {
  url: string
  key: string
}

/**
 * Upload a file to Cloudflare R2
 * @param file - File to upload
 * @param filename - Optional custom filename (will be sanitized)
 * @returns Upload result with public URL and key
 */
export async function uploadToR2(file: File, filename?: string): Promise<UploadResult> {
  try {
    // Generate a unique filename if not provided
    const timestamp = Date.now()
    const sanitizedName = filename
      ? filename.replace(/[^a-zA-Z0-9.-]/g, "_")
      : `${timestamp}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`

    const key = `${FOLDER_NAME}/${sanitizedName}`

    // Convert File to Buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Upload to R2
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: buffer,
      ContentType: file.type,
    })

    await r2Client.send(command)

    // Construct public URL
    const url = `${PUBLIC_URL}/${key}`

    return { url, key }
  } catch (error) {
    console.error("[v0] R2 upload error:", error)
    throw new Error("Failed to upload file to R2")
  }
}

/**
 * Delete a file from Cloudflare R2
 * @param key - File key to delete
 */
export async function deleteFromR2(key: string): Promise<void> {
  try {
    const command = new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    })

    await r2Client.send(command)
  } catch (error) {
    console.error("[v0] R2 delete error:", error)
    throw new Error("Failed to delete file from R2")
  }
}

/**
 * Extract R2 key from public URL
 * @param url - Public URL
 * @returns R2 key or null if invalid
 */
export function extractKeyFromUrl(url: string): string | null {
  try {
    const urlObj = new URL(url)
    const pathname = urlObj.pathname
    // Remove leading slash
    return pathname.startsWith("/") ? pathname.slice(1) : pathname
  } catch {
    return null
  }
}
