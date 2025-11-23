import { supabase } from './supabase'

// Function to create sample loved visits for demonstration
export async function createSampleVisits(storeId: string) {
  try {
    console.log('🎨 Creating sample loved visits for store:', storeId)

    const sampleVisits = [
      {
        store_id: storeId,
        loved: true,
        photos: [
          'wasabi:visit_photos/sample1_front.jpg',
          'wasabi:visit_photos/sample1_side.jpg',
          'wasabi:visit_photos/sample1_back.jpg'
        ],
        created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 1 week ago
      },
      {
        store_id: storeId,
        loved: true,
        photos: [
          'wasabi:visit_photos/sample2_cut1.jpg',
          'wasabi:visit_photos/sample2_cut2.jpg'
        ],
        created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 2 weeks ago
      },
      {
        store_id: storeId,
        loved: true,
        photos: [
          'wasabi:visit_photos/sample3_style1.jpg',
          'wasabi:visit_photos/sample3_style2.jpg',
          'wasabi:visit_photos/sample3_style3.jpg',
          'wasabi:visit_photos/sample3_final.jpg'
        ],
        created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 1 month ago
      }
    ]

    const { data, error } = await supabase
      .from('visits')
      .insert(sampleVisits)
      .select()

    if (error) {
      console.error('❌ Error creating sample visits:', error)
      console.error('❌ Full error details:', JSON.stringify(error, null, 2))
      return false
    }

    console.log('✅ Created sample visits:', data?.length || 0)
    return true
  } catch (error) {
    console.error('❌ Error in createSampleVisits:', error)
    return false
  }
}

// Function to check if sample visits already exist
export async function checkForExistingVisits(storeId: string) {
  try {
    const { data, error } = await supabase
      .from('visits')
      .select('id')
      .eq('store_id', storeId)
      .eq('loved', true)

    if (error) {
      console.error('❌ Error checking existing visits:', error)
      return false
    }

    return (data?.length || 0) > 0
  } catch (error) {
    console.error('❌ Error in checkForExistingVisits:', error)
    return false
  }
}