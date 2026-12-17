import { cn } from "@/lib/utils";

type Pallet = { name: string; sku: string; units: number; low?: boolean };

// One aisle at WH-NYC, top level first. Bin codes follow aisle-bay-level, as printed on real beam labels.
const levels: { level: number; bays: [Pallet[], Pallet[]] }[] = [
  {
    level: 3,
    bays: [
      [{ name: "Ergonomic Office Chair", sku: "CH-ERG-001", units: 24 }],
      [
        { name: "Bluetooth Headphones", sku: "HP-BT-001", units: 160 },
        { name: "HD Webcam 1080p", sku: "WC-HD-001", units: 95 },
      ],
    ],
  },
  {
    level: 2,
    bays: [
      [
        { name: "Wireless Mouse", sku: "WM-2024-001", units: 450 },
        { name: "Mechanical Keyboard", sku: "KB-MECH-001", units: 120 },
      ],
      [{ name: "USB-C Cable 2M", sku: "CAB-USB-C-001", units: 12, low: true }],
    ],
  },
  {
    level: 1,
    bays: [
      [{ name: "Adjustable Laptop Stand", sku: "LS-ADJ-001", units: 85 }],
      [
        { name: "4-Port USB Hub", sku: "HD-USB-4PORT", units: 210 },
        { name: "Extended Mouse Pad", sku: "MP-XL-001", units: 340 },
      ],
    ],
  },
];

// Beams go up from the floor, then each level's pallets drop onto their beam
const beamDelay = (level: number) => 150 + (level - 1) * 140;
const palletDelay = (level: number, index: number) => beamDelay(level) + 380 + index * 90;

function Upright({ column }: { column: number }) {
  return (
    <div
      className="relative row-span-full overflow-hidden rounded-[3px] bg-primary"
      style={{ gridColumn: column, gridRow: "1 / 8" }}
    >
      {/* The slots punched down a real upright */}
      <div
        className="absolute inset-x-[3.5px] inset-y-2 rounded-full"
        style={{
          background:
            "repeating-linear-gradient(to bottom, transparent 0 8px, rgb(0 0 0 / 0.3) 8px 14px)",
        }}
      />
    </div>
  );
}

function PalletCard({ pallet, delay, className }: { pallet: Pallet; delay: number; className?: string }) {
  return (
    <div
      // At most half a bay wide, so a lone pallet leaves an empty slot beside it
      className={cn(
        "flex min-w-0 flex-1 flex-col motion-safe:animate-pallet-in min-[440px]:max-w-[calc(50%-4px)]",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className={cn(
          "relative rounded-md border bg-card px-2 py-1.5 shadow-[0_1px_2px_rgb(14_23_48/0.08)] sm:px-2.5 sm:py-2",
          pallet.low && "border-tape ring-1 ring-tape"
        )}
      >
        {pallet.low && (
          <span className="absolute -top-2 right-1.5 rounded-[3px] bg-tape px-1 text-[0.6rem] leading-4 font-semibold text-deck">
            Low
          </span>
        )}
        <p className="text-[0.68rem] leading-tight font-semibold sm:text-xs">{pallet.name}</p>
        <p className="truncate font-mono text-[0.6rem] text-muted-foreground sm:text-[0.65rem]">
          {pallet.sku}
        </p>
        <p className="mt-1 flex items-baseline gap-1">
          <span className="font-display text-sm font-extrabold sm:text-base">{pallet.units}</span>
          <span className="text-[0.6rem] text-muted-foreground">units</span>
        </p>
      </div>
      {/* Pallet seen from the front: a deck board on three blocks */}
      <div className="mx-1.5 h-[3px] rounded-[1px] bg-deck/35 dark:bg-deck-foreground/25" />
      <div
        className="mx-1.5 h-1.5"
        style={{
          background:
            "linear-gradient(90deg, var(--pallet) 0 16%, transparent 16% 42%, var(--pallet) 42% 58%, transparent 58% 84%, var(--pallet) 84%)",
        }}
      />
    </div>
  );
}

export function RackElevation() {
  return (
    <figure className="w-full [--pallet:rgb(12_26_63/0.35)] dark:[--pallet:rgb(233_238_251/0.25)]">
      <div
        className="grid"
        style={{
          gridTemplateColumns: "12px minmax(0,1fr) 12px minmax(0,1fr) 12px",
          // Three levels of pallets + beam, clearance above the floor, the floor, the aisle line
          gridTemplateRows: "repeat(3, minmax(84px, auto) 12px) 22px 10px 4px",
        }}
      >
        <Upright column={1} />
        <Upright column={3} />
        <Upright column={5} />

        {levels.map(({ level, bays }, levelIndex) => {
          const contentRow = levelIndex * 2 + 1;

          return bays.map((pallets, bayIndex) => {
            const column = bayIndex * 2 + 2;
            const bin = `A-0${bayIndex + 1}-${level}`;

            return [
              <div
                key={`${bin}-pallets`}
                className="flex items-end gap-1.5 px-1.5 pt-3 sm:gap-2 sm:px-2"
                style={{ gridColumn: column, gridRow: contentRow }}
              >
                {pallets.map((pallet, index) => (
                  <PalletCard
                    key={pallet.sku}
                    pallet={pallet}
                    delay={palletDelay(level, index)}
                    // Narrow screens keep one pallet per bay
                    className={index > 0 ? "hidden min-[440px]:flex" : undefined}
                  />
                ))}
              </div>,
              <div
                key={`${bin}-beam`}
                className="relative origin-left rounded-[2px] bg-beam motion-safe:animate-beam-in"
                style={{
                  gridColumn: column,
                  gridRow: contentRow + 1,
                  animationDelay: `${beamDelay(level)}ms`,
                }}
              >
                <span className="absolute top-1/2 left-2 -translate-y-1/2 rounded-[3px] border border-deck/25 bg-white px-1 font-mono text-[0.58rem] leading-[13px] font-semibold text-deck">
                  {bin}
                </span>
              </div>,
            ];
          });
        })}

        {/* Floor, with the yellow aisle line painted in front of the rack */}
        <div className="col-span-full border-t border-foreground/20" style={{ gridRow: 8 }} />
        <div className="col-span-full -mx-[3%] rounded-full bg-tape/80" style={{ gridRow: 9 }} />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">WH-NYC</span>
        <span aria-hidden>·</span>
        <span>Central Warehouse NYC</span>
        <span aria-hidden>·</span>
        <span>Aisle A</span>
      </figcaption>
    </figure>
  );
}
