// This service handles all data fetching from the Supabase database.
import { supabase } from '../supabaseClient/supabaseClient';
import { Sale, Show } from '../types/data';

export const getSalesData = async (): Promise<Sale[] | null> => {
    if (!supabase) return null;
    const { data, error } = await supabase.from('sales').select('*');
    if (error) {
        console.error('Error fetching sales data:', error);
        return null;
    }
    return data;
};

export const getShowsData = async (): Promise<Show[] | null> => {
    if (!supabase) return null;
    const { data, error } = await supabase.from('shows').select('*');
    if (error) {
        console.error('Error fetching shows data:', error);
        return null;
    }
    return data;
};
