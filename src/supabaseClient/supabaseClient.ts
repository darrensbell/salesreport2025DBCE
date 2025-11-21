// This file initializes the Supabase client.
import { createClient } from '@supabase/supabase-js';
import { Database } from '../../supabase/types/database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and anonymous key are required.');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
    db: {
        schema: 'dbce_sales',
    },
});
