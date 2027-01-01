import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  ContactDetails,
  DeliveryAddress,
  DemoOrder,
  PaymentStatus,
  SavedAddress,
} from "@/lib/checkout";

/**
 * Guest checkout + demo-order state, persisted in localStorage so the
 * demo journey survives refreshes and back/forward navigation. Holds
 * no secrets. Demo orders created here exist only in this browser.
 */
interface CheckoutState {
  contact: ContactDetails;
  address: DeliveryAddress;
  shippingMethodId: string | null;
  orders: DemoOrder[];
  addresses: SavedAddress[];
  setContact: (contact: ContactDetails) => void;
  setAddress: (address: DeliveryAddress) => void;
  setShippingMethodId: (id: string | null) => void;
  addOrder: (order: DemoOrder) => void;
  setOrderPaymentStatus: (orderId: string, status: PaymentStatus) => void;
  resetCheckout: () => void;
  resetDemoOrders: () => void;
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  updateAddress: (id: string, address: Omit<SavedAddress, "id">) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

const EMPTY_CONTACT: ContactDetails = { name: "", email: "", phone: "" };
const EMPTY_ADDRESS: DeliveryAddress = {
  country: "IN",
  address1: "",
  address2: "",
  city: "",
  state: "",
  postalCode: "",
};

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      contact: EMPTY_CONTACT,
      address: EMPTY_ADDRESS,
      shippingMethodId: null,
      orders: [],
      addresses: [],
      setContact: (contact) => set({ contact }),
      setAddress: (address) => set({ address }),
      setShippingMethodId: (shippingMethodId) => set({ shippingMethodId }),
      addOrder: (order) =>
        set((state) => ({ orders: [order, ...state.orders] })),
      setOrderPaymentStatus: (orderId, paymentStatus) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, paymentStatus } : order,
          ),
        })),
      resetCheckout: () =>
        set({
          contact: EMPTY_CONTACT,
          address: EMPTY_ADDRESS,
          shippingMethodId: null,
        }),
      resetDemoOrders: () => set({ orders: [] }),
      addAddress: (address) =>
        set((state) => ({
          addresses: [
            ...state.addresses.map((a) =>
              address.isDefault ? { ...a, isDefault: false } : a,
            ),
            {
              ...address,
              id: `addr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
            },
          ],
        })),
      updateAddress: (id, address) =>
        set((state) => ({
          addresses: state.addresses.map((a) =>
            a.id === id
              ? {
                  ...address,
                  id,
                  isDefault: address.isDefault || a.isDefault,
                }
              : address.isDefault
                ? { ...a, isDefault: false }
                : a,
          ),
        })),
      deleteAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        })),
      setDefaultAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        })),
    }),
    {
      name: "nooranaa-checkout-demo",
      partialize: (state) => ({
        contact: state.contact,
        address: state.address,
        shippingMethodId: state.shippingMethodId,
        orders: state.orders,
        addresses: state.addresses,
      }),
      storage: createJSONStorage(() =>
        typeof window === "undefined"
          ? (undefined as unknown as Storage)
          : window.localStorage,
      ),
    },
  ),
);
