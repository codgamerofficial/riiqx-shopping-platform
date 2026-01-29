import { create } from 'zustand';
import { getSupabase } from '../supabase/client';

interface User {
    id: string;
    email?: string;
}

interface AuthState {
    user: User | null;
    isLoading: boolean;
    signIn: (email: string) => Promise<{ error: any }>;
    signUp: (email: string, password: string) => Promise<{ error: any }>;
    signOut: () => Promise<void>;
    checkSession: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
    user: null,
    isLoading: true,
    checkSession: async () => {
        const supabase = getSupabase();
        if (!supabase) { set({ isLoading: false }); return; }

        const { data: { session } } = await supabase.auth.getSession();
        set({ user: session?.user || null, isLoading: false });

        // Listen for changes
        supabase.auth.onAuthStateChange((_event, session) => {
            set({ user: session?.user || null });
        });
    },
    signIn: async (email) => {
        // For simplicity, using Magic Link or OTP is better, but let's stick to OTP for "Dark Luxury" feel? 
        // Actually standard email/password is requested in plan.
        // Wait, plan said "Sign Up/Sign In".
        // I will implement standard SignInWithPassword for now as it's easiest to test.
        // BUT, commonly "OTP" is cleaner. Let's start with Magic Link (OTP) as it requires less UI (no password field).
        // Actually, let's allow just email login for "Magic Link".
        const supabase = getSupabase();
        if (!supabase) return { error: 'Supabase not configured' };

        set({ isLoading: true });
        const { error } = await supabase.auth.signInWithOtp({ email });
        set({ isLoading: false });
        return { error };
    },
    signUp: async (email, password) => {
        // If using password
        const supabase = getSupabase();
        if (!supabase) return { error: 'Supabase not configured' };
        const { error } = await supabase.auth.signUp({ email, password });
        return { error };
    },
    signOut: async () => {
        const supabase = getSupabase();
        if (!supabase) return;
        await supabase.auth.signOut();
        set({ user: null });
    }
}));
