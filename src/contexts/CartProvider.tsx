import { useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../data/products";
import CartContext from "./CartContext";
import type { CartItem } from "./CartContext";

interface CartProviderProps {
  children: ReactNode;
}

function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (product: Product) => {
    setItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        const updatedItems = previousItems.map((item) => {
          if (item.product.id === product.id) {
            return {
              ...item,
              quantity: item.quantity + 1,
            };
          }

          return item;
        });

        return updatedItems;
      }

      return [
        ...previousItems,
        {
          product,
          quantity: 1,
        },
      ];
    });
  };

  const removeItem = (productId: number) => {
    setItems((previousItems) => {
      return previousItems.filter((item) => item.product.id !== productId);
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    setItems((previousItems) => {
      return previousItems.map((item) => {
        if (item.product.id === productId) {
          return {
            ...item,
            quantity: quantity,
          };
        }

        return item;
      });
    });
  };

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
