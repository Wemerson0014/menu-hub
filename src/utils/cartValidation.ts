import type { CartItem } from "../contexts/CartContext";

function isObject(item: unknown): item is Record<string, unknown> {
  return item !== null && typeof item === "object";
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidCartItem(item: unknown): item is CartItem {
  if (!isObject(item)) {
    return false;
  }

  if (!isObject(item.product)) {
    return false;
  }

  if (!isFiniteNumber(item.product.id)) {
    return false;
  }

  if (!isFiniteNumber(item.product.price)) {
    return false;
  }

  if (item.product.price <= 0) {
    return false;
  }

  if (!isNonEmptyString(item.product.name)) {
    return false;
  }

  if (!isNonEmptyString(item.product.description)) {
    return false;
  }

  if (!isNonEmptyString(item.product.image)) {
    return false;
  }

  if (!isNonEmptyString(item.product.category)) {
    return false;
  }

  if (!isFiniteNumber(item.quantity)) {
    return false;
  }

  if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
    return false;
  }

  return true;
}

export function isValidStoredCart(cart: unknown): cart is {
  items: CartItem[];
  updatedAt: number;
} {
  if (!isObject(cart)) {
    return false;
  }

  if (!Array.isArray(cart.items)) {
    return false;
  }

  if (!cart.items.every(isValidCartItem)) {
    return false;
  }

  if (!isFiniteNumber(cart.updatedAt)) {
    return false;
  }

  if (cart.updatedAt <= 0) {
    return false;
  }

  if (cart.updatedAt > Date.now()) {
    return false;
  }

  return true;
}
