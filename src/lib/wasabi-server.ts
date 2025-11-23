import { Client } from 'minio'

// Initialize MinIO client for server-side use
let minioClient: Client | null = null

function getMinioClient(): Client {
  if (!minioClient) {
    minioClient = new Client({
      endPoint: 's3.ap-southeast-1.wasabisys.com',
      port: 443,
      useSSL: true,
      accessKey: process.env.WASABI_ACCESS_KEY_ID!,
      secretKey: process.env.WASABI_SECRET_ACCESS_KEY!,
    })
  }
  return minioClient
}

const BUCKET_NAME = process.env.WASABI_BUCKET_NAME!
const PRESIGNED_URL_EXPIRY = 20 * 60 * 60 // 20 hours in seconds

// Simple in-memory cache for presigned URLs (server-side only)
const urlCache = new Map<string, { url: string; expires: number }>()

/**
 * Generate presigned URL for server-side rendering
 */
export async function generatePresignedUrl(wasabiPath: string): Promise<string> {
  try {
    if (!wasabiPath) return ''

    console.log('🔄 Server-side generating presigned URL for:', wasabiPath)

    // Extract path from wasabi: protocol
    let objectPath = wasabiPath
    if (wasabiPath.startsWith('wasabi:')) {
      objectPath = wasabiPath.replace('wasabi:', '')
    }

    // Check cache first
    const cached = urlCache.get(objectPath)
    if (cached && cached.expires > Date.now()) {
      console.log('✅ Using cached server-side presigned URL for:', objectPath)
      return cached.url
    }

    // Generate new presigned URL
    const client = getMinioClient()
    const presignedUrl = await client.presignedGetObject(
      BUCKET_NAME,
      objectPath,
      PRESIGNED_URL_EXPIRY
    )

    console.log('✅ Generated new server-side presigned URL for:', objectPath)

    // Cache the URL (expires 1 hour before the actual URL expires for safety)
    const cacheExpiry = Date.now() + (PRESIGNED_URL_EXPIRY - 3600) * 1000
    urlCache.set(objectPath, { url: presignedUrl, expires: cacheExpiry })

    return presignedUrl
  } catch (error) {
    console.error('❌ Error generating server-side presigned URL:', error)

    // Return placeholder images as fallback
    if (wasabiPath.includes('cover')) {
      return 'https://images.unsplash.com/photo-1560472355-536de3962603?w=800&h=400&fit=crop'
    } else if (wasabiPath.includes('avatar')) {
      return 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face'
    }

    // Last resort: try direct URL (will likely fail with 403)
    const path = wasabiPath.startsWith('wasabi:') ? wasabiPath.replace('wasabi:', '') : wasabiPath
    return `https://style-memory-photos.s3.ap-southeast-1.wasabisys.com/${path}`
  }
}