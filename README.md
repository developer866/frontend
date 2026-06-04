# Zinc Store — Modular File Structure

## Where everything lives

```
src/
├── types/
│   └── index.ts              ← ALL shared TypeScript interfaces (Product, CartItem, Order…)
│
├── lib/
│   ├── utils.ts              ← fmt(), toKobo(), cn(), generateRef(), truncate()
│   └── api.ts                ← All fetch calls to backend (getProducts, createOrder, verifyPayment)
│
├── context/
│   └── CartContext.tsx       ← Cart state (add, remove, increment, decrement, clear, total, count)
│
├── hooks/
│   └── useScramble.ts        ← Matrix scramble text animation hook
│
├── data/
│   └── products.ts           ← PRODUCTS array, FILTERS, NG_STATES
│
├── components/
│   ├── ui/
│   │   ├── ClothingSVG.tsx   ← SVG clothing illustrations (bomber, jeans, sweater, cargo, shirt)
│   │   ├── ProductCard.tsx   ← Individual product card with hover size selector + add to cart
│   │   ├── ScrollReveal.tsx  ← motion/react scroll-triggered reveal wrapper
│   │   └── Carousel.tsx      ← Draggable 3D fan carousel
│   └── cart/
│       ├── CartButton.tsx    ← Navbar cart icon (only shows when count > 0)
│       ├── CartModal.tsx     ← Slide-in cart drawer with qty controls
│       └── CheckoutModal.tsx ← 2-step checkout form + Paystack integration
│
└── app/
    ├── page.tsx              ← ZincLanding (homepage)
    ├── collections/
    │   └── page.tsx          ← ZincCollections (uses all cart modules)
    ├── lookbook/
    │   └── page.tsx          ← ZincLookbook
    ├── about/
    │   └── page.tsx          ← ZincAbout
    ├── contact/
    │   └── page.tsx          ← ZincContact
    └── api/                  ← Backend routes (next step)
        ├── products/
        │   └── route.ts      ← GET /api/products
        ├── orders/
        │   └── route.ts      ← POST /api/orders
        └── paystack/
            └── verify/
                └── route.ts  ← POST /api/paystack/verify
```

## Import aliases (tsconfig.json paths)

Make sure your `tsconfig.json` has these path aliases:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

## How components import each other

```ts
// In any component:
import type { Product, CartItem } from "@/types";
import { fmt, toKobo } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useScramble } from "@/hooks/useScramble";
import { ClothingSVG } from "@/components/ui/ClothingSVG";
import { ProductCard } from "@/components/ui/ProductCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Carousel } from "@/components/ui/Carousel";
import { CartButton } from "@/components/cart/CartButton";
import { CartModal } from "@/components/cart/CartModal";
import { CheckoutModal } from "@/components/cart/CheckoutModal";
import { PRODUCTS, FILTERS, NG_STATES } from "@/data/products";
import { createOrder, verifyPayment } from "@/lib/api";
```

## Next step — Backend

Run these to set up the backend:

```bash
npm install prisma @prisma/client
npm install resend           # for order confirmation emails
npx prisma init
```

Then add your environment variables to `.env.local`:

```
DATABASE_URL="postgresql://..."    # Neon free tier
PAYSTACK_SECRET_KEY="sk_live_..."
RESEND_API_KEY="re_..."
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY="pk_live_..."
```
