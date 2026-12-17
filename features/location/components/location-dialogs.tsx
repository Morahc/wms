"use client";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { useReceipt } from "@/components/receipt/receipt-provider";
import { useLocation } from "../context/location-context";

export function LocationDialogs() {
  const { open, setOpen, currentRow } = useLocation();
  const acknowledge = useReceipt();

  // currentRow is kept after closing (so the close animation can play) and replaced on the next open
  return (
    <>
      {currentRow && (
        <ConfirmDialog
          key="location-delete"
          destructive
          open={open === "delete"}
          onOpenChange={(isOpen) => !isOpen && setOpen(null)}
          handleConfirm={() => {
            setOpen(null);
            acknowledge(
              {
                title: "Location deleted",
                subject: currentRow.name,
                details: [{ label: "Code", value: currentRow.code }],
                tone: "removed",
              },
              { redirectTo: "/locations" }
            );
          }}
          className="max-w-md"
          title={`Delete ${currentRow.name}?`}
          desc={
            <>
              You are about to delete <strong>{currentRow.name}</strong> ({currentRow.code}). <br />
              This action cannot be undone.
            </>
          }
          confirmText="Delete"
        />
      )}
    </>
  );
}
