import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../data/products";
import CartContext from "./CartContext";
import type { CartItem } from "./CartContext";
import { isValidStoredCart } from "../utils/cartValidation";

const CART_STORAGE_KEY = "menuhub-cart";

interface StoredCart {
  items: CartItem[];
  updatedAt: number;
}
interface CartProviderProps {
  children: ReactNode;
}

function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (!storedCart) {
        return [];
      }

      const parsedCart: unknown = JSON.parse(storedCart);

      if (!isValidStoredCart(parsedCart)) {
        localStorage.removeItem(CART_STORAGE_KEY);
        return [];
      }

      const isExpired = Date.now() - parsedCart.updatedAt > 24 * 60 * 60 * 1000;

      if (isExpired) {
        localStorage.removeItem(CART_STORAGE_KEY);
        return [];
      }

      return parsedCart.items;
    } catch (error) {
      console.error("Erro ao recuperar o carrinho:", error);

      try {
        localStorage.removeItem(CART_STORAGE_KEY);
      } catch (removeError) {
        console.error("Erro ao remover o carrinho:", removeError);
      }

      return [];
    }
  });

  useEffect(() => {
    try {
      if (items.length === 0) {
        localStorage.removeItem(CART_STORAGE_KEY);
        return;
      }
      const cartToStore: StoredCart = {
        items,
        updatedAt: Date.now(),
      };
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartToStore));
    } catch (error) {
      console.error("Erro ao salvar o carrinho:", error);
    }
  }, [items]);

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
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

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
