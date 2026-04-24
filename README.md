# SuperCatalog — Dynamic Multi-Category Product Catalog

A responsive, dynamic catalog application built with Next.js and TypeScript that renders heterogeneous product data across multiple categories without hardcoding category-specific logic.

---

## Overview

This project implements a **multi-category catalog system** where each item can have **different attributes**, and the UI adapts dynamically based on the data structure.

The application consumes a structured JSON dataset and:

- groups items by category
- renders category-wise sections
- dynamically displays item properties
- provides a dedicated detail page per item

This directly satisfies the assignment requirement of rendering **category-specific attributes dynamically without schema assumptions**

---

## Tech Stack

- **Next.js (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **Motion (animations)**

---

## Key Features

### 1. Dynamic Category Rendering

- Items are grouped at runtime using `category`
- No categories are hardcoded in UI
- A deterministic order is applied using a priority list

```ts
const grouped = groupByCategory(items)
```

Each category is rendered as a separate section with its own grid.

---

### 2. Category-Based Layout (Home Page)

Instead of filtering or tab-based UI, the catalog displays:

```
[Cars]
  → grid of items

[Phones]
  → grid of items
```

This ensures:

- clear visual separation
- no hidden data
- immediate scannability

---

### 3. Reusable Item Card Component

Each item is rendered using a shared `ItemCard` component:

- Image (optimized with Next `<Image />`)
- Title
- Preview of properties (`itemprops.slice(0, 3)`)
- Navigation to detail page

---

### 4. Dynamic Property Rendering (Core Requirement)

The most important part of the assignment:

```tsx
item.itemprops.map((prop) => (
  <div key={prop.label}>
    {prop.label}: {prop.value}
  </div>
))
```

- No assumptions about schema
- Works for all categories (Cars, Phones, Bikes, etc.)
- Fully data-driven UI

---

### 5. Item Detail Page

Each item has a dedicated route:

```
/item/[id]
```

Features:

- Full-size image (no cropping, `object-contain`)
- Category badge
- Item name
- Complete list of properties

---

### 6. Routing Strategy

- Uses index-based routing (`/item/[id]`)
- Static generation via:

```ts
generateStaticParams()
```

Ensures:

- fast navigation
- no runtime data fetching

---

## Project Structure

```
app/
  page.tsx              → Home (category listing)
  item/[id]/page.tsx   → Detail page
  layout.tsx           → Root layout + header

components/
  item-card.tsx        → Reusable item card
  stagger-grid.tsx     → Animation wrapper
  back-button.tsx      → Navigation helper
  header.tsx           → Top bar

lib/
  types.ts             → Type definitions

data.json              → Source dataset
```

---

## Getting Started

```bash
pnpm install
```

Installs dependencies.

```bash
pnpm dev
```

Starts development server.
