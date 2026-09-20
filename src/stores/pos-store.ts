import { create } from 'zustand';

export interface CartItem {
  productId: string;
  name: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  stock: number;
  subtotal: number;
}

export interface POSState {
  items: CartItem[];
  discount: number;
  paymentMethod: string;
  paymentAmount: number;
  addItem: (product: any) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setDiscount: (discount: number) => void;
  setPaymentMethod: (method: string) => void;
  setPaymentAmount: (amount: number) => void;
  getSubtotal: () => number;
  getTotal: () => number;
  getChange: () => number;
  clearCart: () => void;
}

export const usePOSStore = create<POSState>((set, get) => ({
  items: [],
  discount: 0,
  paymentMethod: 'Cash',
  paymentAmount: 0,
  addItem: (product) => {
    set((state) => {
      const existingItem = state.items.find((item) => item.productId === product.id);
      if (existingItem) {
        if (existingItem.quantity >= existingItem.stock) return state; // Don't add if out of stock
        const updatedItems = state.items.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.unitPrice }
            : item
        );
        return { items: updatedItems };
      }
      return {
        items: [
          ...state.items,
          {
            productId: product.id,
            name: product.name,
            sku: product.sku || '',
            unitPrice: product.price,
            quantity: 1,
            stock: product.stock,
            subtotal: product.price,
          },
        ],
      };
    });
  },
  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId),
    }));
  },
  updateQuantity: (productId, quantity) => {
    if (quantity < 1) return;
    set((state) => ({
      items: state.items.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: Math.min(quantity, item.stock),
              subtotal: Math.min(quantity, item.stock) * item.unitPrice,
            }
          : item
      ),
    }));
  },
  setDiscount: (discount) => set({ discount }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  setPaymentAmount: (paymentAmount) => set({ paymentAmount }),
  getSubtotal: () => {
    return get().items.reduce((total, item) => total + item.subtotal, 0);
  },
  getTotal: () => {
    return Math.max(0, get().getSubtotal() - get().discount);
  },
  getChange: () => {
    const total = get().getTotal();
    const amount = get().paymentAmount;
    return Math.max(0, amount - total);
  },
  clearCart: () => {
    set({ items: [], discount: 0, paymentMethod: 'Cash', paymentAmount: 0 });
  },
}));
