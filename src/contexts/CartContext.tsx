import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../data/products";

const CartContext = createContext<CartContextType | null>(null);

interface CartProviderProps {
  children: ReactNode;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
}

function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const addItem = (product: Product) => {
    const existingItem = items.find((item) => item.product.id === product.id);

    if (existingItem) {
      const updatedItems = items.map((item) => {
        if (item.product.id === product.id) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }

        return item;
      });

      setItems(updatedItems);
    } else {
      setItems([
        ...items,
        {
          product,
          quantity: 1,
        },
      ]);
    }
  };
  const removeItem = (productId: number) => {
    const filteredItems = items.filter((item) => item.product.id !== productId);

    setItems(filteredItems);
  };
  const updateQuantity = (productId: number, quantity: number) => {
    const existingItem = items.find((item) => item.product.id === productId);

    if (existingItem) {
      const updatedItems = items.map((item) => {
        if (item.product.id === productId) {
          return {
            ...item,
            quantity: quantity,
          };
        }

        return item;
      });

      setItems(updatedItems);
    }
  };
  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}

export default CartProvider;
