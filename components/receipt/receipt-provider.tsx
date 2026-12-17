"use client";

import type { Route } from "next";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Receipt = {
  /** What happened, in the past tense: "Item created" */
  title: string;
  /** What it happened to: "Wireless Mouse" */
  subject?: string;
  details?: { label: string; value: string }[];
  link?: { href: string; label: string };
  /** "removed" for deletions and cancellations */
  tone?: "done" | "removed";
};

type IssuedReceipt = Receipt & { id: number; issuedAt: Date; path: string };

type AcknowledgeOptions = {
  /** Show the receipt on this page and navigate there (e.g. back to the list after a create) */
  redirectTo?: string;
};

type ReceiptContextValue = {
  receipt: IssuedReceipt | null;
  acknowledge: (receipt: Receipt, options?: AcknowledgeOptions) => void;
  dismiss: () => void;
};

const ReceiptContext = createContext<ReceiptContextValue | null>(null);

export function ReceiptProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [receipt, setReceipt] = useState<IssuedReceipt | null>(null);

  const acknowledge = useCallback(
    (next: Receipt, options?: AcknowledgeOptions) => {
      const path = options?.redirectTo ?? pathname;
      setReceipt({ ...next, id: Date.now(), issuedAt: new Date(), path });
      if (path !== pathname) router.push(path as Route);
    },
    [pathname, router]
  );

  const dismiss = useCallback(() => setReceipt(null), []);

  // A receipt belongs to the page it was issued for; leaving that page clears it
  useEffect(() => {
    setReceipt((current) => (current && current.path !== pathname ? null : current));
  }, [pathname]);

  // While a redirect is in flight, hold the receipt until its page has loaded
  const visibleReceipt = receipt?.path === pathname ? receipt : null;

  return (
    <ReceiptContext value={{ receipt: visibleReceipt, acknowledge, dismiss }}>
      {children}
    </ReceiptContext>
  );
}

function useReceiptContext() {
  const context = useContext(ReceiptContext);
  if (!context) throw new Error("useReceipt must be used within a ReceiptProvider");
  return context;
}

export function useReceipt() {
  return useReceiptContext().acknowledge;
}

export function useCurrentReceipt() {
  const { receipt, dismiss } = useReceiptContext();
  return { receipt, dismiss };
}
