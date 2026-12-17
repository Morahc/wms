"use client";

import { Check, Copy, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCopyToClipboard } from "usehooks-ts";

import { cn } from "@/lib/utils";

type Props = { value: string; label: string; className?: string };

// Confirms in place: the icon turns into a check (or a cross if copying failed) for a moment
export function CopyButton({ value, label, className }: Props) {
  const [, copyToClipboard] = useCopyToClipboard();
  const [result, setResult] = useState<"copied" | "failed" | null>(null);

  useEffect(() => {
    if (!result) return;
    const timeout = setTimeout(() => setResult(null), 1600);
    return () => clearTimeout(timeout);
  }, [result]);

  const Icon = result === "copied" ? Check : result === "failed" ? X : Copy;

  return (
    <button
      type="button"
      aria-label={label}
      onClick={async () => setResult((await copyToClipboard(value)) ? "copied" : "failed")}
      className={cn(
        "grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        result === "copied" && "text-emerald-600 dark:text-emerald-400",
        result === "failed" && "text-destructive",
        className
      )}
    >
      <Icon className="size-3.5" />
      <span className="sr-only" aria-live="polite">
        {result === "copied" ? "Copied" : result === "failed" ? "Couldn't copy" : ""}
      </span>
    </button>
  );
}
