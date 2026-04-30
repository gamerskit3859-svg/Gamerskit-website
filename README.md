# GamersKit BD — Full E-commerce Website

A complete Next.js e-commerce site for GamersKit — Bangladesh's #1 gaming store.

## Pages included

### Customer-facing
- `/` — Homepage with hero, product grid, category filter, search, payment methods
- `/products/[id]` — Product detail page with variants, reviews, WhatsApp order button
- `/checkout` — 3-step checkout (Info → Payment → Confirm) with bKash/Nagad instructions
- `/track` — Order tracking by phone number

### Admin Dashboard (`/admin`)
- **Overview** — Revenue stats, charts, order breakdown, low stock alerts
- **Products** — Full product CRUD with cost/profit tracking, variant support
- **Orders** — All orders with status updates, courier assignment, search/filter
- **Inventory** — Stock alerts, reorder points, restock history
- **Customers** — Customer profiles with order history and WhatsApp link
- **Reports** — Revenue, profit margin, top products chart
- **Coupons** — Create/manage discount codes with usage limits
- **Staff** — Role-based access control (Super Admin / Order Manager / Viewer)
- **Notifications** — Real-time alerts with preference settings
- **Settings** — Store info, delivery partners, payment methods

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open http://localhost:3000
```

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- Inline styles for custom brand colors (no extra UI library needed)

## Customization
- Edit `lib/data.ts` to update products, orders, and customers
- Brand colors: Yellow `#F5C518`, Dark `#0D0D0D`
- WhatsApp number: search for `wa.me/8801700000000` and replace with yours

## Next steps for production
1. Connect a real database (Supabase / PlanetScale / MongoDB)
2. Add authentication for admin (NextAuth.js)
3. Integrate bKash/Nagad payment APIs
4. Connect Pathao/Steadfast courier APIs for auto-tracking
5. Add SMS/WhatsApp notification service (e.g. Twilio or BD-local provider)
