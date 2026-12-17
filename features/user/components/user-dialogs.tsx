"use client";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { useReceipt } from "@/components/receipt/receipt-provider";
import { useUser } from "../context/user-context";
import { InviteUserDialog } from "./invite-user-dialog";

export function UserDialogs() {
  const { open, setOpen, currentRow } = useUser();
  const acknowledge = useReceipt();

  return (
    <>
      <InviteUserDialog open={open == "invite"} onOpenChange={() => setOpen("invite")} />
      {/* currentRow is kept after closing (so the close animation can play) and replaced on the next open */}
      {currentRow && (
        <>
          <ConfirmDialog
            destructive
            open={open === "delete"}
            onOpenChange={(isOpen) => !isOpen && setOpen(null)}
            handleConfirm={() => {
              setOpen(null);
              acknowledge({ title: "Employee deleted", subject: currentRow.name, tone: "removed" });
            }}
            className="max-w-md"
            title={`Delete employee`}
            desc={
              <>
                You are about to delete <strong>{currentRow.name}'s</strong> account. <br />
                This action cannot be undone.
              </>
            }
            confirmText="Delete"
          />
          <ConfirmDialog
            destructive
            open={open === "deactivate"}
            onOpenChange={(isOpen) => !isOpen && setOpen(null)}
            handleConfirm={() => {
              setOpen(null);
              acknowledge({
                title: "Employee deactivated",
                subject: currentRow.name,
                details: [{ label: "Email", value: currentRow.email }],
              });
            }}
            className="max-w-md"
            title={`Deactivate employee`}
            desc={
              <>
                You are about to deactivate <strong>{currentRow.name}'s</strong> account.
              </>
            }
            confirmText="Deactivate"
            children={
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                <li>They'll be logged out immediately</li>
                <li>They won't be able to log in</li>
                <li>All data and activity history will be preserved</li>
                <li>You can reactivate this account later </li>
              </ul>
            }
          />
        </>
      )}
    </>
  );
}
