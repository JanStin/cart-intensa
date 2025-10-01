import { defineStore } from 'pinia';
import type { Product, CartItem } from '~/shared/api/mockData';

interface CartState {
  items: CartItem[];
}

export const useCartStore = defineStore('cart', {
  state: (): CartState => ({
    items: []
  }),

  getters: {
    totalItems: (state): number => {
      return state.items.reduce((total, item) => total + item.quantity, 0);
    },

    totalPrice: (state): number => {
      return state.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
    },

    isInCart:
      (state) =>
      (productId: number): boolean => {
        return state.items.some((item) => item.product.id === productId);
      },

    getItemQuantity:
      (state) =>
      (productId: number): number => {
        const item = state.items.find((item) => item.product.id === productId);
        return item ? item.quantity : 0;
      }
  },

  actions: {
    addToCart(product: Product) {
      const existingItem = this.items.find((item) => item.product.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        this.items.push({
          product,
          quantity: 1
        });
      }

      this.saveToLocalStorage();
    },

    removeFromCart(productId: number) {
      this.items = this.items.filter((item) => item.product.id !== productId);
      this.saveToLocalStorage();
    },

    updateQuantity(productId: number, quantity: number) {
      const item = this.items.find((item) => item.product.id === productId);

      if (item) {
        if (quantity <= 0) {
          this.removeFromCart(productId);
        } else {
          item.quantity = quantity;
        }
      }

      this.saveToLocalStorage();
    },

    clearCart() {
      this.items = [];
      this.saveToLocalStorage();
    },

    loadFromLocalStorage() {
      if (process.client) {
        const saved = localStorage.getItem('cart');
        if (saved) {
          try {
            this.items = JSON.parse(saved);
          } catch (error) {
            console.error('Error loading cart from localStorage:', error);
            this.items = [];
          }
        }
      }
    },

    saveToLocalStorage() {
      if (process.client) {
        localStorage.setItem('cart', JSON.stringify(this.items));
      }
    }
  }
});
