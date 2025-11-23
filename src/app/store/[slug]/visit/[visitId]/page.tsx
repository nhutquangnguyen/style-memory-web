import { notFound } from 'next/navigation'
import { supabase, Store, Visit } from '@/lib/supabase'
import { generatePresignedUrl } from '@/lib/wasabi-server'
import Image from 'next/image'
import Link from 'next/link'
import ImageGallery from '@/components/ImageGallery'

interface VisitDetailPageProps {
  params: Promise<{
    slug: string
    visitId: string
  }>
}

async function getVisitWithStore(slug: string, visitId: string): Promise<{ visit: Visit & { photoUrls?: string[] }; store: Store & { coverUrl?: string; avatarUrl?: string } } | null> {
  try {
    // Get the store first
    const { data: storeData, error: storeError } = await supabase
      .from('stores')
      .select('*')
      .eq('slug', slug)
      .single()

    if (storeError || !storeData) {
      console.error('Store not found:', storeError)
      return null
    }

    // Get the specific visit with service names (without photos to avoid relationship issues)
    // Note: visits table uses store_id to link to stores
    const { data: visitData, error: visitError } = await supabase
      .from('visits')
      .select(`
        *,
        services (
          name
        )
      `)
      .eq('id', visitId)
      .eq('store_id', storeData.id)
      .eq('loved', true)
      .single()

    if (visitError || !visitData) {
      console.error('Visit not found:', visitError)
      return null
    }

    // Generate presigned URLs for store images
    const store = storeData as Store
    const coverUrl = store.cover ? await generatePresignedUrl(store.cover) : undefined
    const avatarUrl = store.avatar ? await generatePresignedUrl(store.avatar) : undefined

    // Fetch photos for this visit separately
    const { data: photosData, error: photosError } = await supabase
      .from('photos')
      .select('storage_path')
      .eq('visit_id', visitId)

    // Generate presigned URLs for visit photos
    const visit = visitData as Visit
    let photoUrls: string[] = []

    if (!photosError && photosData && photosData.length > 0) {
      photoUrls = await Promise.all(
        photosData.map(async (photo: any) => {
          return await generatePresignedUrl(photo.storage_path)
        })
      )
    }

    return {
      visit: {
        ...visit,
        service_name: visit.services?.name || null,
        photoUrls
      },
      store: {
        ...store,
        coverUrl,
        avatarUrl
      }
    }
  } catch (error) {
    console.error('Error fetching visit details:', error)
    return null
  }
}

export default async function VisitDetailPage({ params }: VisitDetailPageProps) {
  const { slug, visitId } = await params
  const result = await getVisitWithStore(slug, visitId)

  if (!result) {
    notFound()
  }

  const { visit, store } = result

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link
              href={`/store/${slug}`}
              className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              Back to {store.name}
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Visit Header */}
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  Visit Details
                </h1>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {new Date(visit.visit_date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {new Date(visit.visit_date).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </div>
              <div className="text-red-500">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Photo Gallery */}
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Photos {visit.photoUrls && visit.photoUrls.length > 0 ? `(${visit.photoUrls.length})` : ''}
            </h2>
            <ImageGallery
              images={visit.photoUrls || []}
              altPrefix="Visit photo"
            />
          </div>

          {/* Visit Information */}
          <div className="p-6 border-t bg-gray-50">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Visit Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">Store Details</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {store.name}
                  </div>
                  {store.address && (
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {store.address}
                    </div>
                  )}
                  {store.phone && (
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <a href={`tel:${store.phone}`} className="text-blue-600 hover:text-blue-800">
                        {store.phone}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">Visit Details</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    Visit ID: {visit.id.slice(0, 8)}...
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                    Loved Visit
                  </div>
                  {visit.photoUrls && (
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {visit.photoUrls.length} Photo{visit.photoUrls.length !== 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Generate metadata for SEO
export async function generateMetadata({ params }: VisitDetailPageProps) {
  const { slug, visitId } = await params
  const result = await getVisitWithStore(slug, visitId)

  if (!result) {
    return {
      title: 'Visit Not Found'
    }
  }

  const { visit, store } = result
  const visitDate = new Date(visit.visit_date).toLocaleDateString()

  return {
    title: `Visit to ${store.name} - ${visitDate} | Style Memory`,
    description: `View photos and details from your loved visit to ${store.name} on ${visitDate}. ${visit.photoUrls?.length || 0} photos captured.`,
    openGraph: {
      title: `Visit to ${store.name}`,
      description: `Loved visit on ${visitDate}`,
      images: visit.photoUrls ? [{ url: visit.photoUrls[0] }] : [],
    },
  }
}