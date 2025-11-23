import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// Define the Store type based on your Supabase stores table
export interface Store {
  id: string
  name: string
  slug: string
  phone: string | null
  address: string | null
  avatar: string | null
  cover: string | null
  created_at?: string
  updated_at?: string
}

// Define the Service type based on your Supabase services table
export interface Service {
  id: string
  name: string
  created_at?: string
  updated_at?: string
}

// Define the Photo type for the photos table
export interface Photo {
  id: string
  visit_id: string
  storage_path: string
  created_at: string
  updated_at?: string
}

// Define the Visit type based on your Supabase visits table
export interface Visit {
  id: string
  store_id: string      // Primary link to stores (NOT NULL)
  staff_id?: string     // Optional link to staff
  client_id?: string
  user_id?: string
  service_id?: string
  service_type?: string // Service type for filtering
  service_name?: string // Service name from services table join
  loved: boolean
  rating?: number
  visit_date: string
  photos?: Photo[] | null  // Now an array of Photo objects from joined table
  created_at: string
  updated_at?: string
  notes?: string
  products_used?: string
}