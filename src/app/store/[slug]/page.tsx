import { notFound } from 'next/navigation'
import { supabase, Store, Visit } from '@/lib/supabase'
import { generatePresignedUrl } from '@/lib/wasabi-server'
import StorePageClient from './StorePageClient'

interface StorePageProps {
  params: Promise<{
    slug: string
  }>
}

// Server-side data fetching function
async function getStoreWithVisits(slug: string) {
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

    // Get the visits first without join
    const { data: visitsData, error: visitsError } = await supabase
      .from('visits')
      .select('*')
      .eq('store_id', storeData.id)
      .eq('loved', true)
      .order('visit_date', { ascending: false })

    if (visitsError) {
      console.error('Error fetching visits:', visitsError)
      return { store: storeData, visits: [] }
    }

    // Get unique service IDs from visits
    const serviceIds = [...new Set(visitsData?.map(visit => visit.service_id).filter(Boolean) || [])]
    console.log('Found service IDs:', serviceIds)

    // Temporary service mapping until permissions are fixed
    // You'll need to replace these with actual service IDs and names from your database
    const tempServiceMap = new Map([
      ['708e1474-332a-48ce-9ff8-49aa40924850', 'Haircut'],
      ['cb78d52a-8ca3-43c3-824c-8b0f46545625', 'Color'],
      ['df8fd1d8-8418-4a4b-aab7-1dd30cf8ce2d', 'Styling'],
      ['32d61dc5-dc54-4347-8fbe-c3b2fb1bf5e6', 'Manicure']
    ])

    // Try to fetch services separately (will work once permissions are added)
    const { data: servicesData, error: servicesError } = await supabase
      .from('services')
      .select('id, name')
      .in('id', serviceIds)

    let serviceMap = tempServiceMap // Use temporary map as fallback

    if (!servicesError && servicesData && servicesData.length > 0) {
      // Use real data if we have permissions
      serviceMap = new Map()
      servicesData.forEach(service => {
        serviceMap.set(service.id, service.name)
      })
      console.log('Using real services data:', Object.fromEntries(serviceMap))
    } else {
      console.log('Using temporary service mapping (add read permissions to services table):', Object.fromEntries(serviceMap))
      if (servicesError) {
        console.error('Services fetch error:', servicesError)
      }
    }

    // Generate presigned URLs for store images
    const store = storeData as Store
    const coverUrl = store.cover ? await generatePresignedUrl(store.cover) : undefined
    const avatarUrl = store.avatar ? await generatePresignedUrl(store.avatar) : undefined

    // Generate presigned URLs for visit photos by fetching photos separately
    const visits = await Promise.all(
      (visitsData || []).map(async (visit: any) => {
        // Fetch photos for this visit separately
        const { data: photosData, error: photosError } = await supabase
          .from('photos')
          .select('storage_path')
          .eq('visit_id', visit.id)

        let photoUrls: string[] = []
        if (!photosError && photosData && photosData.length > 0) {
          photoUrls = await Promise.all(
            photosData.map(async (photo: any) => {
              return await generatePresignedUrl(photo.storage_path)
            })
          )
        }

        // Get service name from the service map
        const serviceName = visit.service_id ? serviceMap.get(visit.service_id) : null

        return {
          ...visit,
          service_name: serviceName,
          photoUrls
        }
      })
    )

    return {
      store: {
        ...store,
        coverUrl,
        avatarUrl
      },
      visits
    }
  } catch (error) {
    console.error('Error in getStoreWithVisits:', error)
    return null
  }
}

export default async function StorePage({ params }: StorePageProps) {
  const { slug } = await params
  const result = await getStoreWithVisits(slug)

  if (!result) {
    notFound()
  }

  const { store, visits } = result

  return (
    <StorePageClient
      store={store}
      visits={visits}
    />
  )
}

// Generate metadata for SEO
export async function generateMetadata({ params }: StorePageProps) {
  const { slug } = await params
  const result = await getStoreWithVisits(slug)

  if (!result) {
    return {
      title: 'Store Not Found'
    }
  }

  const { store } = result

  return {
    title: `${store.name} - Style Memory`,
    description: `Visit ${store.name}${store.address ? ` located at ${store.address}` : ''}. Contact us at ${store.phone || 'our store'}.`,
    openGraph: {
      title: store.name,
      description: `Visit ${store.name}${store.address ? ` located at ${store.address}` : ''}`,
      images: store.coverUrl ? [{ url: store.coverUrl }] : [],
    },
  }
}