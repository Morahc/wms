import { cn } from "@/lib/utils";

// Brand mark: the front of a pallet rack bay (two uprights, two beams)
export function RackMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-lg bg-beam text-beam-foreground",
        className
      )}
    >
      <svg viewBox="0 0 24 24" className="size-[62%]" fill="none" stroke="currentColor">
        <path d="M5 3v18M19 3v18" strokeWidth="3" strokeLinecap="round" />
        <path d="M5 9.5h14M5 16h14" strokeWidth="2.5" />
      </svg>
    </span>
  );
}
