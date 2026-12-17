"use client";

import { ArrowRight, Check, Trash2, X } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { useCurrentReceipt } from "./receipt-provider";

const timeFormatter = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });

/**
 * The confirmation for an action: a slip pinned to the top of the page content, like a
 * receipt fed out under the header. It stays until it's dismissed or the user leaves the page.
 */
export function ReceiptSlip() {
  const { receipt, dismiss } = useCurrentReceipt();

  return (
    // The live region stays mounted so screen readers announce each new receipt
    <div role="status" aria-live="polite" className="sticky top-0 z-20 px-4 md:px-6">
      {receipt && (
        <div
          key={receipt.id}
          className="pt-3 drop-shadow-[0_10px_18px_rgb(14_23_48/0.14)] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-6 motion-safe:duration-300 motion-reduce:animate-in motion-reduce:fade-in dark:drop-shadow-[0_10px_18px_rgb(0_0_0/0.5)]"
        >
          <div className="torn-bottom flex items-start gap-3 bg-card px-4 pt-3.5 pb-5 text-card-foreground md:items-center md:gap-4 md:px-5">
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full",
                receipt.tone === "removed"
                  ? "bg-muted text-muted-foreground"
                  : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-900"
              )}
            >
              {receipt.tone === "removed" ? <Trash2 className="size-4" /> : <Check className="size-4" />}
            </span>

            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-sm leading-snug">
                <span className="font-semibold">{receipt.title}</span>
                {receipt.subject && (
                  <>
                    <span className="mx-1.5 text-muted-foreground">·</span>
                    <span className="text-muted-foreground">{receipt.subject}</span>
                  </>
                )}
              </p>
              {receipt.details && receipt.details.length > 0 && (
                <dl className="flex flex-wrap gap-x-4 gap-y-0.5 font-mono text-[0.7rem] text-muted-foreground">
                  {receipt.details.map(({ label, value }) => (
                    <div key={label} className="flex gap-1.5">
                      <dt className="uppercase tracking-wider">{label}</dt>
                      <dd className="font-medium text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1 md:gap-3">
              {receipt.link && (
                <Link
                  href={receipt.link.href as Route}
                  className="hidden items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-primary hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:inline-flex"
                >
                  {receipt.link.label}
                  <ArrowRight className="size-3.5" />
                </Link>
              )}
              <time
                dateTime={receipt.issuedAt.toISOString()}
                className="hidden font-mono text-xs text-muted-foreground md:block"
              >
                {timeFormatter.format(receipt.issuedAt)}
              </time>
              <button
                type="button"
                onClick={dismiss}
                aria-label="Dismiss"
                className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
