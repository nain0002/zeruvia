# ZERUVIA 2.0 ARCHITECTURE & SYSTEM DESIGN

## 1. FULL ARCHITECTURE
- **Frontend**: Next.js 15 (App Router), React 19, Server Components & Client Components.
- **Styling**: Tailwind CSS v4, custom CSS variables for Glassmorphism 2.0, dynamic gradients, 3D depth layers.
- **Animations**: Framer Motion (page transitions, scroll reveals, hover effects), GSAP (complex timelines), Three.js / React Three Fiber (3D elements).
- **Backend / API**: Next.js Route Handlers (`src/app/api/...`), Node.js ecosystem.
- **Database**: PostgreSQL with Prisma ORM.
- **Payments**: Stripe (Checkout Sessions, Billing Portal, Webhooks).
- **Auth**: NextAuth.js (Discord OAuth, Google, Email/Password, 2FA).
- **State Management**: Zustand / React Context.

## 2. DATABASE SCHEMA (PRISMA)
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String?   @unique
  emailVerified DateTime?
  image         String?
  discordId     String?
  stripeId      String?
  role          Role      @default(USER)
  subscriptions Subscription[]
  purchases     Purchase[]
  tickets       Ticket[]
}

enum Role {
  USER
  ADMIN
}

model Product {
  id          String   @id @default(cuid())
  name        String
  description String
  price       Float
  stripeId    String
  type        ProductType
  purchases   Purchase[]
}

enum ProductType {
  SCRIPT
  SUBSCRIPTION
}

model Subscription {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  plan      String
  status    String
  stripeId  String   @unique
  createdAt DateTime @default(now())
}

model Purchase {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  productId String
  product   Product  @relation(fields: [productId], references: [id])
  createdAt DateTime @default(now())
}

model Ticket {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  subject   String
  status    String
  createdAt DateTime @default(now())
}
```

## 3. FOLDER STRUCTURE
```
src/
├── app/
│   ├── (auth)/             # Login/Register
│   ├── (dashboard)/        # Client Portal, Admin Panel
│   │   ├── dashboard/
│   │   ├── admin/
│   │   └── billing/
│   ├── api/                # API routes (stripe, auth, webhooks)
│   ├── layout.tsx
│   └── page.tsx            # Main Landing
├── components/
│   ├── ui/                 # Reusable shadcn/glassmorphism components
│   ├── 3d/                 # React Three Fiber components
│   ├── animations/         # Framer Motion wrappers
│   ├── global/             # Header, Footer
│   ├── sections/           # Hero, Pricing, Services
│   └── widgets/            # Dashboard widgets, AI chat
├── lib/
│   ├── prisma.ts
│   ├── stripe.ts
│   └── utils.ts
├── styles/
│   └── globals.css         # Glassmorphism, Neon effects
└── types/
```

## 4. UI SYSTEM
- **Glassmorphism 2.0**: `backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.1)]`.
- **Colors**: Deep dark backgrounds (`#050505`), neon blue (`#00f0ff`), cyber pink (`#ff003c`), and gold for elite tiers.
- **Typography**: Inter/Geist for UI, custom cinematic fonts for headers.
- **Interactive**: Mouse-reactive radial gradients on hover.

## 5. ANIMATION SYSTEM
- **Lenis**: Smooth scrolling globally.
- **Framer Motion**: Page transitions (`initial={{ opacity: 0 }} animate={{ opacity: 1 }}`), scroll reveals (`whileInView`), and layout animations.
- **Three.js**: Floating GTA-style elements (cash, cars, servers) in Hero section.

## 6. STRIPE ARCHITECTURE
- Integration with Stripe Checkout for one-time scripts.
- Stripe Billing Portal for subscription management (upgrade/downgrade).
- Webhooks (`/api/webhooks/stripe`) to listen to `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted` to update Prisma DB.

## 7. DASHBOARD ARCHITECTURE
- Sidebar with glassmorphism.
- React Query for live data fetching.
- Recharts for animated analytics graphs.
- AI Chat widget context-aware of user's subscriptions.

## 8. WORDPRESS CONVERSION PLAN
- Each component in `src/components/sections` takes explicit props (e.g., `heading`, `subtext`, `features`).
- If porting to WordPress/Elementor later, these components can be exported as Web Components or rewritten mapping ACF (Advanced Custom Fields) directly to these prop structures.
