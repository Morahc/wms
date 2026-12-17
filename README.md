# Baywise

Baywise is an inventory and shipment management dashboard for a business that runs several sites: warehouses, distribution centers, stores and offices. It keeps track of what's stocked where, moves stock between sites, and records who changed what.

It's a front-end project built with Next.js. There's no backend: the app runs on sample data, and actions like creating an item or marking a shipment delivered are confirmed on screen but not saved.

## What you can do

**Inventory**
- Browse and search every item, with its SKU, category, unit cost and status
- Open an item to see its stock totals, dimensions and handling needs (fragile, special handling)
- See how much of an item is stocked at each location
- Create and edit items, add stock at a location, and delete items

**Locations**
- Browse warehouses, distribution centers, stores and offices, and filter by type
- Open a location to see its address, manager contact details, stock summary and recent activity
- Create, edit and delete locations

**Shipments**
- Create transfers between two of your locations, or customer orders with carrier, tracking and shipping costs
- Move shipments along their lifecycle: pending → in transit → delivered, or cancel them
- Open a shipment to see its route, dates, notes and shipping details

**Employees**
- Browse and search employees, and filter by role (admin, manager, staff)
- Create employees, invite them by email, deactivate or delete them

**Everything else**
- An overview with stock and shipment totals, shipments per month and shipments by status
- An activity log, searchable and filterable by area (inventory, stock, locations, shipments, employees)
- Account settings with password change and two-factor authentication
- Light, dark or system theme, and a choice of body font
- A command menu for jumping between pages (<kbd>⌘</kbd> <kbd>K</kbd>)

Completed actions are confirmed with a short receipt at the top of the page. For example, "Shipment marked delivered · SHP-2024-001", with a link to the record.

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router, typed routes, Turbopack) and React 19
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) with [shadcn/ui](https://ui.shadcn.com) components built on Radix UI
- [TanStack Table](https://tanstack.com/table) for searchable, filterable, paginated tables
- [React Hook Form](https://react-hook-form.com) with [Zod](https://zod.dev) schemas for form validation
- [Recharts](https://recharts.org) for charts
- Archivo and IBM Plex Mono via `next/font`

## Getting started

You'll need [Bun](https://bun.sh) or Node.js 20+.

```bash
bun install
bun dev
```

Then open [http://localhost:3000](http://localhost:3000). The landing page is at `/` and the dashboard is at `/dashboard`.

To make a production build:

```bash
bun run build
bun start
```

npm works too (`npm install`, `npm run dev`). Fonts are fetched from Google Fonts the first time you run or build the app.

## Project structure

```
app/                 Routes: the landing page (/) and the dashboard under app/(dashboard)
features/<area>/     Everything for one area (inventory, location, shipments, user, ...)
  components/        Tables, forms, dialogs and columns
  api/               Zod schemas for each form
  data.ts            Sample data
components/          Shared UI: shadcn/ui primitives, layout, data table, receipts
config/              Site name, fonts and theme settings
context/             Theme, font and search providers
types/api.ts         Domain types (items, locations, shipments, employees, activity)
```

## Design

The visual identity comes from warehouse pallet racking: blue uprights and orange beams on a cool, concrete-toned background, with aisle-tape yellow reserved for pending and low-stock states. Titles use Archivo in its expanded width, and identifiers like SKUs, location codes and shipment numbers are set in IBM Plex Mono so they read as codes.
