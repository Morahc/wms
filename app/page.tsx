import { Activity, ArrowRight, Box, Building, Truck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { RackMark } from "@/components/brand/rack-mark";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/config/site";
import { inventoryItems } from "@/features/inventory/data";
import { RackElevation } from "@/features/landing/components/rack-elevation";
import { locations } from "@/features/location/data";
import { dummyShipments } from "@/features/shipments/data";
import { shipmentStatusVariants } from "@/features/shipments/utils";
import { users } from "@/features/user/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: `${site.name} · Inventory and shipments across every site` },
};

const ctaClassName =
  "inline-flex h-11 items-center gap-2 rounded-lg bg-beam px-5 text-sm font-semibold text-beam-foreground transition-colors hover:bg-beam/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

const modules = [
  {
    title: "Inventory",
    icon: Box,
    description:
      "Keep a record of every item with its SKU, category, cost and handling needs. See how much sits at each location and add stock as it arrives.",
    preview: (
      <div className="flex items-center gap-3 text-sm">
        <span className="min-w-0 flex-1 truncate font-medium">Wireless Mouse</span>
        <Badge variant="code">WM-2024-001</Badge>
        <span className="font-mono text-xs text-muted-foreground">450 units</span>
      </div>
    ),
  },
  {
    title: "Locations",
    icon: Building,
    description:
      "Set up warehouses, distribution centers, stores and offices, each with an address, a manager and a short code you'll see everywhere.",
    preview: (
      <div className="flex flex-wrap gap-1.5">
        {["WH-NYC", "DC-LA", "WH-CHI", "STORE-MIA", "DC-SEA"].map((code) => (
          <Badge key={code} variant="code">
            {code}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    title: "Shipments",
    icon: Truck,
    description:
      "Transfer stock between your sites or send orders to customers, then mark each shipment in transit or delivered as it moves.",
    preview: (
      <div className="flex items-center gap-2 text-sm">
        <span className="font-mono text-xs font-medium">SHP-2024-001</span>
        <Badge variant="code">WH-NYC</Badge>
        <ArrowRight className="size-3.5 text-muted-foreground" />
        <Badge variant="code">DC-LA</Badge>
        <Badge variant={shipmentStatusVariants.in_transit} className="ml-auto">
          In transit
        </Badge>
      </div>
    ),
  },
  {
    title: "Employees & activity",
    icon: Activity,
    description:
      "Give admins, managers and staff their own access, and check the activity log to see who changed what, and where.",
    preview: (
      <p className="text-sm">
        <span className="font-medium">Michael Johnson</span>{" "}
        <span className="text-muted-foreground">adjusted Wireless Mouse at</span>{" "}
        <Badge variant="code">WH-NYC</Badge>{" "}
        <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">+50</span>
      </p>
    ),
  },
];

const lifecycle = [
  { status: "pending", label: "Pending", text: "Created and waiting to leave the origin." },
  {
    status: "in_transit",
    label: "In transit",
    text: "On its way. Customer orders carry a carrier and tracking number.",
  },
  { status: "delivered", label: "Delivered", text: "Arrived at the destination." },
] as const;

export default function Home() {
  return (
    <div className="min-h-svh overflow-x-clip">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <RackMark />
          <span className="font-display text-base font-extrabold">{site.name}</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-3">
          <a
            href="#inside"
            className="hidden rounded-md px-2 py-1 text-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:block"
          >
            What&apos;s inside
          </a>
          <Link href="/dashboard" className={buttonVariants({ size: "sm" })}>
            Open dashboard
          </Link>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-8 pb-16 md:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-16 lg:pt-14 lg:pb-24">
          <div className="max-w-xl">
            <h1 className="font-display text-[2.4rem] leading-[1.02] font-extrabold sm:text-5xl lg:text-[3.5rem]">
              Know what&apos;s on every shelf, at every site.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
              {site.name} tracks stock across your warehouses, distribution centers and stores.
              Move it between them with transfers, send it out with customer orders, and see who
              changed what.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/dashboard" className={ctaClassName}>
                Open dashboard
                <ArrowRight className="size-4" />
              </Link>
              <a
                href="#inside"
                className="rounded-md text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                See what&apos;s inside
              </a>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              Filled with sample data. Changes you make aren&apos;t saved.
            </p>
          </div>

          <RackElevation />
        </section>

        <section id="inside" className="scroll-mt-6 border-y bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
            <h2 className="font-display text-2xl font-extrabold md:text-3xl">What you can do</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Four areas, the same ones you&apos;ll find in the sidebar.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {modules.map(({ title, icon: Icon, description, preview }) => (
                <article
                  key={title}
                  className="flex flex-col gap-4 rounded-xl border bg-background p-5 md:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg bg-accent text-primary">
                      <Icon className="size-[1.1rem]" />
                    </span>
                    <h3 className="text-lg font-semibold">{title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                  <div className="mt-auto rounded-lg border bg-card px-3.5 py-3">{preview}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <h2 className="font-display text-2xl font-extrabold md:text-3xl">How a shipment moves</h2>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {/* The track the statuses sit on */}
            <div
              aria-hidden
              className="absolute top-3 right-[calc((100%-3rem)/3)] left-3 hidden border-t-2 border-dashed border-border md:block"
            />
            {lifecycle.map(({ status, label, text }) => (
              <li key={status} className="relative space-y-3">
                <span className="relative inline-block bg-background pr-2">
                  <Badge variant={shipmentStatusVariants[status]}>{label}</Badge>
                </span>
                <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted-foreground">
            You can cancel a shipment any time before it&apos;s delivered.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6 md:pb-24">
          <div className="flex flex-col items-start gap-6 rounded-2xl bg-deck px-6 py-10 text-deck-foreground md:flex-row md:items-center md:justify-between md:px-10 dark:border">
            <div>
              <h2 className="font-display text-2xl font-extrabold md:text-3xl">
                Take a look around
              </h2>
              <p className="mt-2 max-w-xl text-deck-foreground/75">
                {inventoryItems.length} items, {locations.length} locations,{" "}
                {dummyShipments.length} shipments and {users.length} people, ready to explore.
              </p>
            </div>
            <Link href="/dashboard" className={cn(ctaClassName, "shrink-0 focus-visible:ring-offset-deck")}>
              Open dashboard
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground md:px-6">
          <span>{site.name}</span>
          <span>{site.description}</span>
        </div>
      </footer>
    </div>
  );
}
