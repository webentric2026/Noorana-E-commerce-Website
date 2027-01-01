import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartItem {
  /** Product (or variant) identifier. */
  id: string;
  name: string;
  variant?: string;
  quantity: number;
  /** Unit price in minor currency units (paise/cents). Never float money. */
  unitPriceMinor?: number;
  /** ISO 4217 currency code, e.g. "INR". */
  currency?: string;
}

interface ShopState {
  cartItems: CartItem[];
  wishlistIds: string[];
  cartOpen: boolean;
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  setCartQuantity: (id: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  setCartOpen: (open: boolean) => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      cartItems: [],
      wishlistIds: [],
      cartOpen: false,
      addToCart: (item, quantity = 1) =>
        set((state) => {
          const existing = state.cartItems.find((i) => i.id === item.id);
          if (existing) {
            return {
              cartItems: state.cartItems.map((i) =>
                i.id === item.id
                  ? { ...i, quantity: Math.max(1, i.quantity + quantity) }
                  : i,
              ),
            };
          }
          return { cartItems: [...state.cartItems, { ...item, quantity }] };
        }),
      removeFromCart: (id) =>
        set((state) => ({
          cartItems: state.cartItems.filter((i) => i.id !== id),
        })),
      clearCart: () => set({ cartItems: [] }),
      setCartQuantity: (id, quantity) =>
        set((state) => ({
          cartItems: state.cartItems.map((i) =>
            i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i,
          ),
        })),
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlistIds: state.wishlistIds.includes(productId)
            ? state.wishlistIds.filter((id) => id !== productId)
            : [...state.wishlistIds, productId],
        })),
      setCartOpen: (open) => set({ cartOpen: open }),
    }),
    {
      name: "noorana-shop",
      // Persist only catalogue-independent shopper state, never UI state.
      partialize: (state) => ({
        cartItems: state.cartItems,
        wishlistIds: state.wishlistIds,
      }),
      storage: createJSONStorage(() =>
        typeof window === "undefined"
          ? (undefined as unknown as Storage)
          : window.localStorage,
      ),
    },
  ),
);

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
