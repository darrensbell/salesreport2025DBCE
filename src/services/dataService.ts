// This service handles all data fetching from the Supabase database.
import { supabase } from '../supabaseClient/supabaseClient';
import { EventSummary, SalesYesterday, Show } from '../types/data';

export const getEventSummary = async (): Promise<EventSummary[] | null> => {
    if (!supabase) return null;
    const { data, error } = await supabase.from('event_summary').select('*');
    if (error) {
        console.error('Error fetching event summary:', error);
        return null;
    }
    return data;
};

export const getSalesYesterday = async (): Promise<SalesYesterday[] | null> => {
    if (!supabase) return null;
    const { data, error } = await supabase.from('sales_yesterday').select('*');
    if (error) {
        console.error('Error fetching sales from yesterday:', error);
        return null;
    }
    return data;
};

export const getShows = async (): Promise<Show[] | null> => {
    if (!supabase) return null;
    const { data, error } = await supabase.from('shows').select('*');
    if (error) {
        console.error('Error fetching shows:', error);
        return null;
    }
    return data;
};
