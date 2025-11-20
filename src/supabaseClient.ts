
import { createClient } from '@supabase/supabase-js'
import { Database } from '../supabase/types/database.types'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Explicitly setting the schema to 'dbce_sales' during client initialization
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  db: {
    schema: 'dbce_sales',
  },
})
