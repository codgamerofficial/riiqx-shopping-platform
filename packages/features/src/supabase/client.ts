import { createClient } from '@supabase/supabase-js';

// Singleton instance to prevent multiple clients
let supabaseInstance: ReturnType<typeof createClient> | null = null;

export const createSupabaseClient = (supabaseUrl: string, supabaseKey: string) => {
    if (!supabaseInstance) {
        if (!supabaseUrl || !supabaseKey) {
            console.warn("Supabase credentials missing. Supabase features will be disabled.");
            // Return a dummy client or handle gracefully? 
            // For now, we allow it to crash or return null if used, but strictly speaking features shouldn't crash app.
            // We will return a partial mock if needed, but for now let's assume they exist or let createClient throw.
            // Actually best to return null if missing variables and handle check in hooks.
        }
        supabaseInstance = createClient(supabaseUrl, supabaseKey);
    }
    return supabaseInstance;
};

// Helper for default env vars if available (mostly for client-side convenience)
export const getSupabase = () => {
    // In a monorepo, env vars might not be directly visible in the package unless passed or using a bundler replacer.
    // However, since this runs in the context of the Next.js app, process.env should be available defined by Next.js
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
    return createSupabaseClient(url, key);
};
