import { create } from 'zustand';
import type { Plan } from '../types/plan';

interface CartItem {
  plan: Plan;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (plan: Plan) => void;
  removeItem: (planId: string) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (plan) =>
    set((state) => {
      const exists = state.items.find((i) => i.plan.id === plan.id);
      if (exists) {
        return {
          items: state.items.map((i) =>
            i.plan.id === plan.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { plan, quantity: 1 }] };
    }),
  removeItem: (planId) =>
    set((state) => ({
      items: state.items.filter((i) => i.plan.id !== planId),
    })),
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + i.plan.priceTND * i.quantity, 0),
}));
