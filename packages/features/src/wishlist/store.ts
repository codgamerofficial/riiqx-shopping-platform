import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface WishlistItem {
    handle: string;
    title: string;
    image: string;
    price: string;
}

interface WishlistState {
    items: WishlistItem[];
    addItem: (item: WishlistItem) => void;
    removeItem: (handle: string) => void;
    isInWishlist: (handle: string) => boolean;
}

// Safe storage for SSR
const storage = typeof window !== 'undefined' ? window.localStorage : {
    getItem: () => null,
    setItem: () => { },
    removeItem: () => { },
};

export const useWishlist = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (item) => set((state) => {
                if (state.items.find(i => i.handle === item.handle)) return state;
                return { items: [...state.items, item] };
            }),
            removeItem: (handle) => set((state) => ({
                items: state.items.filter(i => i.handle !== handle)
            })),
            isInWishlist: (handle) => !!get().items.find(i => i.handle === handle),
        }),
        {
            name: 'riiqx-wishlist',
            storage: createJSONStorage(() => storage),
        }
    )
);
// Note: Actual database sync for wishlist is skipped for this MVP step
// to focus on UI interactions first, as requested by "Persistence" verification being local check initially.
