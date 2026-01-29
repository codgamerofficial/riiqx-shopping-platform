import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// Safe storage for SSR
const storage = typeof window !== 'undefined' ? window.localStorage : {
    getItem: () => null,
    setItem: () => { },
    removeItem: () => { },
};

export interface CartItem {
    id: string;
    variantId: string;
    quantity: number;
    title: string;
    handle: string;
    image?: string;
    price: string;
}

interface CartState {
    isOpen: boolean;
    items: CartItem[];
    openCart: () => void;
    closeCart: () => void;
    addItem: (item: CartItem) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    checkoutUrl: string | null;
    setCheckoutUrl: (url: string) => void;
}

export const useCart = create<CartState>()(
    persist(
        (set) => ({
            isOpen: false,
            items: [],
            checkoutUrl: null,
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),
            addItem: (newItem) =>
                set((state) => {
                    const existingItem = state.items.find((i) => i.id === newItem.id);
                    if (existingItem) {
                        return {
                            items: state.items.map((i) =>
                                i.id === newItem.id ? { ...i, quantity: i.quantity + newItem.quantity } : i
                            ),
                            isOpen: true,
                        };
                    }
                    return { items: [...state.items, newItem], isOpen: true };
                }),
            removeItem: (id) =>
                set((state) => ({
                    items: state.items.filter((i) => i.id !== id),
                })),
            updateQuantity: (id, quantity) =>
                set((state) => ({
                    items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
                })),
            clearCart: () => set({ items: [] }),
            setCheckoutUrl: (url) => set({ checkoutUrl: url }),
        }),
        {
            name: 'riiqx-cart-storage',
            storage: createJSONStorage(() => storage),

            partialize: (state) => ({ items: state.items, checkoutUrl: state.checkoutUrl }), // Only persist items and url
        }
    )
);
