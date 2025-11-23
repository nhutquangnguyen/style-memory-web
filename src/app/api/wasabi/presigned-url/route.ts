import { NextRequest, NextResponse } from 'next/server'
import { Client } from 'minio'

// Initialize MinIO client for Wasabi
const minioClient = new Client({
  endPoint: 's3.ap-southeast-1.wasabisys.com',
  port: 443,
  useSSL: true,
  accessKey: process.env.WASABI_ACCESS_KEY_ID!,
  secretKey: process.env.WASABI_SECRET_ACCESS_KEY!,
})

const BUCKET_NAME = process.env.WASABI_BUCKET_NAME!
const PRESIGNED_URL_EXPIRY = 20 * 60 * 60 // 20 hours in seconds (matching Flutter app)

// Simple in-memory cache for presigned URLs
const urlCache = new Map<string, { url: string; expires: number }>()

export async function POST(request: NextRequest) {
  try {
    const { wasabiPath } = await request.json()

    if (!wasabiPath || typeof wasabiPath !== 'string') {
      return NextResponse.json(
        { error: 'Invalid wasabiPath parameter' },
        { status: 400 }
      )
    }

    console.log('🔄 Generating presigned URL for:', wasabiPath)

    // Extract path from wasabi: protocol
    let objectPath = wasabiPath
    if (wasabiPath.startsWith('wasabi:')) {
      objectPath = wasabiPath.replace('wasabi:', '')
    }

    // Check cache first
    const cached = urlCache.get(objectPath)
    if (cached && cached.expires > Date.now()) {
      console.log('✅ Using cached presigned URL for:', objectPath)
      return NextResponse.json({ url: cached.url })
    }

    // Generate new presigned URL
    const presignedUrl = await minioClient.presignedGetObject(
      BUCKET_NAME,
      objectPath,
      PRESIGNED_URL_EXPIRY
    )

    console.log('✅ Generated new presigned URL for:', objectPath)

    // Cache the URL (expires 1 hour before the actual URL expires for safety)
    const cacheExpiry = Date.now() + (PRESIGNED_URL_EXPIRY - 3600) * 1000
    urlCache.set(objectPath, { url: presignedUrl, expires: cacheExpiry })

    return NextResponse.json({ url: presignedUrl })
  } catch (error) {
    console.error('❌ Error generating presigned URL:', error)
    return NextResponse.json(
      { error: 'Failed to generate presigned URL' },
      { status: 500 }
    )
  }
}