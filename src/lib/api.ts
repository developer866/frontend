// ─────────────────────────────────────────────────────────────
// lib/api.ts
// All API calls to the Next.js backend in one place.
// Never call fetch() directly in components — always go through here.
// This makes it easy to swap endpoints, add auth headers, or
// mock calls during testing.
// ─────────────────────────────────────────────────────────────

import type {
  ApiResponse,
  CartItem,
  CheckoutForm,
  Order,
  Product,
} from "@/types";

// Base URL — works in both dev and production
const BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

// ── Generic fetch wrapper ──────────────────────────────────────
// Centralises error handling so every call returns ApiResponse<T>
async function request<T>(
  path: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    const json = await res.json();

    if (!res.ok) {
      return { ok: false, error: json.error ?? `HTTP ${res.status}` };
    }

    return { ok: true, data: json };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return { ok: false, error: message };
  }
}

// ── Products ───────────────────────────────────────────────────
// GET /api/products — fetch all products from the database
// (replace static data/products.ts with this once backend is live)
export const getProducts = (): Promise<ApiResponse<Product[]>> =>
  request<Product[]>("/api/products");

// ── Orders ────────────────────────────────────────────────────
// POST /api/orders — create a new order and initialise Paystack
export const createOrder = (payload: {
  customer: CheckoutForm;
  items: CartItem[];
  total: number;
}): Promise<ApiResponse<{ orderId: string; paystackUrl: string }>> =>
  request("/api/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });

// GET /api/orders/:id — fetch a single order by ID
export const getOrder = (id: string): Promise<ApiResponse<Order>> =>
  request<Order>(`/api/orders/${id}`);

// ── Paystack ───────────────────────────────────────────────────
// POST /api/paystack/verify — verify payment after redirect
export const verifyPayment = (reference: string): Promise<ApiResponse<Order>> =>
  request<Order>("/api/paystack/verify", {
    method: "POST",
    body: JSON.stringify({ reference }),
  });