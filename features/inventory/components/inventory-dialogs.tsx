"use client";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { useInventory } from "../context/inventory-context";
import { useReceipt } from "@/components/receipt/receipt-provider";

export function InventoryDialogs() {
  const { open, setOpen, currentRow } = useInventory();
  const acknowledge = useReceipt();

  // currentRow is kept after closing (so the close animation can play) and replaced on the next open
  return (
    <>
      {currentRow && (
        <ConfirmDialog
          key="inventory-delete"
          destructive
          open={open === "delete"}
          onOpenChange={(isOpen) => !isOpen && setOpen(null)}
          handleConfirm={() => {
            setOpen(null);
            acknowledge(
              {
                title: "Item deleted",
                subject: currentRow.name,
                details: [{ label: "SKU", value: currentRow.sku }],
                tone: "removed",
              },
              { redirectTo: "/inventory" }
            );
          }}
          className="max-w-md"
          title={`Delete ${currentRow.name}?`}
          desc={
            <>
              You are about to delete <strong>{currentRow.name}</strong> ({currentRow.id}). <br />
              This action cannot be undone.
            </>
          }
          confirmText="Delete"
        />
      )}
    </>
  );
}
