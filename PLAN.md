# Navaa E-Commerce Implementation Plan

## Project Overview
**Goal**: Build a production-ready, high-performance e-commerce platform for women's fashion (Shirts, Pants, Kurtis).
**Focus**: Premium Aesthetics, "Wow" User Experience, customizable Theme Engine, and robust Architecture.

## tech Stack
- **Framework**: Next.js 15+ (App Router)
- **Styling**: TailwindCSS v4 (Layout) + **CSS Modules/Variables** (Advanced Theming & Animations)
- **Database**: PostgreSQL (via Supabase or Neon) + Drizzle ORM
- **Authentication**: Clerk or Supabase Auth
- **UI Components**: Radix UI Primitives (Headless) + Custom "Premium" Styling + Framer Motion
- **Payments**: Stripe / Razorpay (placeholder for now)

---

## 🎨 Phase 1: Design System & Theme Engine (High Priority)
*Focus: Creating a distinct, premium visual identity for "Navaa".*

- [x] **Setup Design Tokens**
    - Define CSS Variables for Colors (Primary, Secondary, Accent, Background, Foreground).
    - Use HSL values for dynamic opacity and shading.
    - Define Typography (Headings: *Playfair Display* or *Cinzel* for elegance; Body: *Inter* or *Lato*).
- [x] **Component Library (Custom "Navaa" UI)**
    - *Button*: Magnetic hover effects, distinct border radius.
    - *Input*: Floating labels, smooth focus transitions.
    - *Card*: Glassmorphism (subtle), hover-lift, image zoom on hover.
    - *Modal/Drawer*: Smooth entry/exit animations (Framer Motion).
- [x] **Global Layout**
    - Responsive Navigation (Hamburger menu with stagger animation).
    - Footer with newsletter and elegant columns.
    - Smooth Scrolling integration (optional but premium feel).

## 🛠 Phase 2: Backend & Database Architecture
*Focus: Scalability and Type Safety.*

- [ ] **Database Schema Design**
    - `users`: Profiles, addresses.
    - `products`: Title, description, price, slug, category (Shirt, Pant, Kurti), images (array), stock.
    - `categories`: Hierarchy support.
    - `orders`: Status, items, total, user connection.
    - `cart`: Persisted cart state.
- [ ] **Setup Drizzle ORM**
    - Initialize connection.
    - Create migration scripts.
- [ ] **API Construction (Server Actions)**
    - `getProducts`: Filtering, sorting, pagination.
    - `getProductBySlug`: Detail view.
    - `addToCart` / `updateCart`.
    - `createOrder`.

## 🔐 Phase 3: Authentication & User Profile
*Focus: Seamless and secure user entry.*

- [ ] **Auth Integration**
    - Login / Register pages (styled to match Navaa theme, not default UI).
    - Social Login (Google).
- [ ] **User Dashboard**
    - Order History view.
    - Saved Addresses.
    - Wishlist functionality.

## 🛍 Phase 4: Frontend Implementation (The "Wow" Factor)
*Focus: specialized selling experience for women's clothes.*

- [x] **Homepage**
    - **Hero Section**: Full-screen video or high-res slider with parallax.
    - **Featured Categories**: "Kurtis", "Pants", "Shirts" with artistic visual entry.
    - **New Arrivals**: Horizontal scroll with snap effect.
- [ ] **Product Listing Page (PLP)**
    - Advanced Filters (Color, Size, Fabric) - *Critical for clothing*.
    - Grid/List toggle.
    - Quick View modal.
- [x] **Product Detail Page (PDP)**
    - [x] Image Gallery: Sticky scroll for details, zoom lens.
    - [x] Size Guide modal.
    - [x] "Complete the Look" (Related products).
    - [x] Sticky "Add to Cart" bar on mobile (Done via ProductInfo sticky).

## 🛒 Phase 5: Cart & Checkout
- [x] **Smart Cart**
    - [x] Slide-out drawer.
    - [x] "You might also like" upsells in cart (Basic implementation in store, UI placeholder in drawer).
    - [x] Free shipping progress bar (Header/Drawer Logic).
- [ ] **Checkout Flow**
    - Address selection.
    - Payment integration.
    - Order Confirmation page with confetti/success animation.

## 🚀 Phase 6: Production Readiness (SEO & Performance)
- [ ] **Metadata**: Dynamic OpenGraph images for products.
- [ ] **Performance**: `next/image` optimization, lazy loading, font optimization.
- [ ] **Analytics**: Integration (Vercel Analytics / Google Analytics).
- [ ] **Error Handling**: Custom 404 and 500 pages.

---
## Suggested Task List for Today
- [x] Initialize Project & Clean Default Styles.
- [x] Install `framer-motion` and `lucide-react`.
- [x] Define the **Color Palette** & **Typography** in `globals.css`.
- [x] Create the **Header/Navbar** component with premium animations.
- [x] Create a **Hero Section** to establish the brand vibe.
