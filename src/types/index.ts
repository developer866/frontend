// ─────────────────────────────────────────────────────────────
// types/index.ts
// Single source of truth for all shared TypeScript types
// Import from here in every component: import type { Product } from "@/types"
// ─────────────────────────────────────────────────────────────

// ── Clothing sizes ─────────────────────────────────────────────
export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";

// ── Product ────────────────────────────────────────────────────
export interface Product {
  id: number;
  tag: string;       // category label e.g. "OUTERWEAR"
  name: string;
  price: number;     // in Naira (whole number, no kobo)
  desc: string;
  sizes: Size[];
  svgKey: string;    // which ClothingSVG illustration to render
  accent: string;    // dominant hex for gradients / card bg
  badge?: string;    // "NEW" | "LIMITED" | "LOW STOCK"
}

// ── Cart ───────────────────────────────────────────────────────
export interface CartItem {
  product: Product;
  size: Size;
  qty: number;
}

// ── Checkout / Order ───────────────────────────────────────────
export interface CheckoutForm {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
}

// Full lifecycle of an order
export type OrderStatus =
  | "pending"      // created, awaiting payment
  | "paid"         // Paystack confirmed
  | "processing"   // being packed
  | "shipped"      // dispatched
  | "delivered"    // received
  | "cancelled";

export interface Order {
  id: string;
  reference: string;       // Paystack payment reference
  customer: CheckoutForm;
  items: CartItem[];
  total: number;           // in Naira
  status: OrderStatus;
  createdAt: string;       // ISO date string
}

// ── Generic API response wrappers ─────────────────────────────
// Every route returns one of these shapes
export interface ApiSuccess<T> {
  ok: true;
  data: T;
}

export interface ApiError {
  ok: false;
  error: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// ── Paystack response shapes ───────────────────────────────────
export interface PaystackInitResponse {
  status: boolean;
  message: string;
  data: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}

export interface PaystackVerifyResponse {
  status: boolean;
  message: string;
  data: {
    status: "success" | "failed" | "abandoned";
    reference: string;
    amount: number;    // in kobo — divide by 100 to get naira
    customer: {
      email: string;
      first_name: string;
      last_name: string;
    };
  };
}