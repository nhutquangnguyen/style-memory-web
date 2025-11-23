/**
 * Convert Wasabi storage URLs to presigned HTTP URLs
 */
export async function getWasabiUrl(wasabiPath: string): Promise<string> {
  if (!wasabiPath) return ''

  console.log('🔄 Converting Wasabi URL:', wasabiPath)

  // If it's already a full HTTP URL, return as-is
  if (wasabiPath.startsWith('http://') || wasabiPath.startsWith('https://')) {
    console.log('✅ Already HTTP URL:', wasabiPath)
    return wasabiPath
  }

  // For wasabi: protocol or direct paths, get presigned URL
  try {
    const response = await fetch('/api/wasabi/presigned-url', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ wasabiPath }),
    })

    if (!response.ok) {
      throw new Error(`Failed to get presigned URL: ${response.statusText}`)
    }

    const { url } = await response.json()
    console.log('✅ Got presigned URL for:', wasabiPath)
    return url
  } catch (error) {
    console.error('❌ Error getting presigned URL:', error)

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