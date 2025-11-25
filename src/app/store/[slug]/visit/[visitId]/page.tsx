import { notFound } from 'next/navigation'
import { supabase, Store, Visit } from '@/lib/supabase'
import { generatePresignedUrl } from '@/lib/wasabi-server'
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
    const { data: storeData, error: storeError } = await supabase
      .from('stores')
      .select('*')
      .eq('slug', slug)
      .single()

    if (storeError || !storeData) {
      return null
    }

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
      return null
    }

    const store = storeData as Store
    const coverUrl = store.cover ? await generatePresignedUrl(store.cover) : undefined
    const avatarUrl = store.avatar ? await generatePresignedUrl(store.avatar) : undefined

    const { data: photosData, error: photosError } = await supabase
      .from('photos')
      .select('storage_path')
      .eq('visit_id', visitId)

    const visit = visitData as Visit & { services?: { name: string } }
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
        service_name: visit.services?.name || undefined,
        photoUrls
      },
      store: {
        ...store,
        coverUrl,
        avatarUrl
      }
    }
  } catch (error) {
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
    <div className="min-h-screen bg-stone-50 pt-16">
      {/* Header */}
      <div className="bg-white border-b border-stone-100">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link
            href={`/store/${slug}`}
            className="inline-flex items-center text-stone-600 hover:text-stone-900 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back to {store.name}
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
          {/* Visit Header */}
          <div className="p-6 border-b border-stone-100">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-medium text-stone-900 mb-2">
                  Visit Details
                </h1>
                <div className="flex items-center gap-4 text-sm text-stone-500">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {new Date(visit.visit_date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
              </div>
              {visit.service_name && (
                <span className="px-3 py-1.5 bg-stone-100 text-stone-600 text-sm rounded-full">
                  {visit.service_name}
                </span>
              )}
            </div>
          </div>

          {/* Photo Gallery */}
          <div className="p-6">
            <h2 className="text-lg font-medium text-stone-900 mb-4">
              Photos {visit.photoUrls && visit.photoUrls.length > 0 ? `(${visit.photoUrls.length})` : ''}
            </h2>
            <ImageGallery
              images={visit.photoUrls || []}
              altPrefix="Visit photo"
            />
          </div>

          {/* Visit Information */}
          {(visit.notes || visit.products_used) && (
            <div className="p-6 border-t border-stone-100 bg-stone-50">
              <h2 className="text-lg font-medium text-stone-900 mb-4">Notes</h2>
              <div className="space-y-4">
                {visit.notes && (
                  <div>
                    <h3 className="text-sm font-medium text-stone-700 mb-1">Stylist Notes</h3>
                    <p className="text-stone-600 text-sm">{visit.notes}</p>
                  </div>
                )}
                {visit.products_used && (
                  <div>
                    <h3 className="text-sm font-medium text-stone-700 mb-1">Products Used</h3>
                    <p className="text-stone-600 text-sm">{visit.products_used}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Store Info */}
          <div className="p-6 border-t border-stone-100">
            <div className="flex items-center gap-4">
              {store.avatarUrl ? (
                <img
                  src={store.avatarUrl}
                  alt={store.name}
                  className="w-12 h-12 rounded-full object-cover border border-stone-200"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center">
                  <span className="text-stone-400 font-medium">{store.name.charAt(0)}</span>
                </div>
              )}
              <div>
                <p className="font-medium text-stone-900">{store.name}</p>
                {store.address && (
                  <p className="text-sm text-stone-500">{store.address}</p>
                )}
              </div>
              {store.phone && (
                <a
                  href={`tel:${store.phone}`}
                  className="ml-auto px-4 py-2 bg-stone-900 text-white text-sm font-medium rounded-full hover:bg-stone-800 transition-colors"
                >
                  Call
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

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
    title: `Visit to ${store.name} - ${visitDate} | StyleMem`,
    description: `View photos from visit to ${store.name} on ${visitDate}.`,
    openGraph: {
      title: `Visit to ${store.name}`,
      description: `Visit on ${visitDate}`,
      images: visit.photoUrls ? [{ url: visit.photoUrls[0] }] : [],
    },
  }
}
