// This service handles the invocation of the CSV ingestion Edge Function.

import { supabase } from '../supabaseClient/supabaseClient';

export const invokeIngestCsv = async (csvData: string) => {
    const { data, error } = await supabase.functions.invoke('ingest-csv', {
        body: csvData,
    });

    if (error) {
        // The error from functions.invoke has a 'context' property
        // which is the Response object from the edge function.
        // We can inspect it for a more detailed error message.
        if ('context' in error) {
            try {
                const errorContext = error.context as any;
                if (typeof errorContext.json === 'function') {
                    const errorJson = await errorContext.json();
                    if (errorJson && errorJson.error) {
                        // Create a new error object to be compatible with the UI
                        return { data: null, error: { message: `Edge Function Error: ${errorJson.error}` } };
                    }
                }
            } catch (e) {
                // If we can't parse the JSON, we'll just fall through and return the original error.
                 console.error("Could not parse Edge Function error:", e);
            }
        }
    }

    return { data, error };
};
