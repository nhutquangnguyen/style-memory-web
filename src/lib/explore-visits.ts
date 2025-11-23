import { supabase } from './supabase'

// Function to explore all available tables and specifically the visits table
export async function exploreVisitsTable() {
  try {
    console.log('🔍 Exploring database tables...')

    // First, let's check what tables are available by trying common table names
    const tableTests = ['visits', 'appointments', 'bookings', 'sessions', 'customers', 'photos']

    for (const tableName of tableTests) {
      try {
        const { data, error } = await supabase
          .from(tableName)
          .select('*')
          .limit(1)

        if (!error && data !== null) {
          console.log(`✅ Found table: ${tableName}`, data?.length || 0, 'records')
          if (data && data.length > 0) {
            console.log(`📊 ${tableName} fields:`, Object.keys(data[0]))
            console.log(`📋 ${tableName} sample data:`, JSON.stringify(data[0], null, 2))
          }
        }
      } catch (e) {
        console.log(`❌ Error checking table ${tableName}:`, e)
      }
    }

    // Try to get visits specifically
    const { data: sampleVisits, error } = await supabase
      .from('visits')
      .select('*')
      .limit(3)

    if (error) {
      console.error('❌ Error exploring visits table:', error)
      console.log('📋 Trying to understand error:', JSON.stringify(error, null, 2))
      return null
    }

    console.log('📋 Sample visits data:', sampleVisits)

    if (sampleVisits && sampleVisits.length > 0) {
      console.log('📊 Visit fields available:', Object.keys(sampleVisits[0]))
    }

    return sampleVisits
  } catch (error) {
    console.error('❌ Error in exploreVisitsTable:', error)
    return null
  }
}

// Function to get loved visits for a store using staff_id (since store_id doesn't exist)
export async function getLovedVisits(storeId: string) {
  try {
    console.log('💝 Fetching loved visits for staff/store:', storeId)

    // First, let's get a sample visit to understand the structure
    const { data: sampleVisit, error: sampleError } = await supabase
      .from('visits')
      .select('*')
      .limit(1)

    if (sampleError) {
      console.error('❌ Error getting sample visit:', sampleError)
      return []
    }

    if (sampleVisit && sampleVisit.length > 0) {
      console.log('📋 Sample visit structure:', Object.keys(sampleVisit[0]))
    }

    // First, let's check what visits exist and what staff_id values they have
    console.log('🎯 Checking all loved visits in the database...')
    console.log('🔍 Looking for visits with staff_id:', storeId)

    const { data: allLovedVisits, error: allVisitsError } = await supabase
      .from('visits')
      .select('id, staff_id, client_id, user_id, loved, visit_date')
      .eq('loved', true)
      .limit(10)

    if (!allVisitsError && allLovedVisits) {
      console.log('📋 All loved visits found:', allLovedVisits.length)
      allLovedVisits.forEach((visit, index) => {
        console.log(`📋 Visit ${index + 1}: id=${visit.id.substring(0, 8)}, staff_id=${visit.staff_id}, loved=${visit.loved}`)
      })
    }

    // Now try to get visits using store_id (the correct field!)
    console.log('🎯 Fetching visits using store_id...')
    let { data: visits, error: visitsError } = await supabase
      .from('visits')
      .select('*')
      .eq('store_id', storeId)
      .eq('loved', true)
      .order('created_at', { ascending: false })

    if (visitsError) {
      console.error('❌ Error fetching loved visits:', visitsError)
      return []
    }

    if (!visits || visits.length === 0) {
      console.log('📋 No loved visits found for this store')
      console.log('🔄 For demo purposes, showing all loved visits with photos...')

      // For demo: get all loved visits instead of filtering by staff_id
      const { data: allVisits, error: allVisitsError } = await supabase
        .from('visits')
        .select('*')
        .eq('loved', true)
        .order('created_at', { ascending: false })
        .limit(5) // Limit to 5 for demo

      if (allVisitsError || !allVisits || allVisits.length === 0) {
        console.error('❌ No loved visits found in database:', allVisitsError)
        return []
      }

      console.log('✅ Found loved visits (all):', allVisits.length)

      // Use these visits instead
      visits = allVisits
    }

    console.log('✅ Found loved visits:', visits.length)

    // Now fetch photos separately for each visit (since photos table has visit_id field)
    console.log('🔄 Fetching photos for each visit...')
    const visitsWithPhotos = await Promise.all(
      visits.map(async (visit) => {
        console.log(`🔄 Fetching photos for visit ID: ${visit.id}`)
        const { data: photos, error: photosError } = await supabase
          .from('photos')
          .select('id, storage_path, visit_id')
          .eq('visit_id', visit.id)

        if (photosError) {
          console.error(`❌ Error fetching photos for visit ${visit.id}:`, photosError)
          return { ...visit, photos: [] }
        }

        console.log(`📸 Found ${photos?.length || 0} photos for visit ${visit.id}`)
        if (photos && photos.length > 0) {
          console.log(`📸 Sample photo:`, photos[0])
        }

        return { ...visit, photos: photos || [] }
      })
    )

    console.log('✅ Found loved visits with photos:', visitsWithPhotos?.length || 0)
    const totalPhotos = visitsWithPhotos.reduce((sum, visit) => sum + (visit.photos?.length || 0), 0)
    console.log('📸 Total photos across all visits:', totalPhotos)

    return visitsWithPhotos
  } catch (error) {
    console.error('❌ Error in getLovedVisits:', error)
    return []
  }
}