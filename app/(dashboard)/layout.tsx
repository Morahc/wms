import { AppSidebar } from "@/components/layout/app-sidebar";
import { ProfileDropdown } from "@/components/profile-dropdown";
import { ReceiptProvider } from "@/components/receipt/receipt-provider";
import { ReceiptSlip } from "@/components/receipt/receipt-slip";
import { Search } from "@/components/search";
import { ThemeSwitch } from "@/components/theme-switch";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReceiptProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="flex h-svh flex-col bg-background">
          <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b px-4 md:px-6">
            <div className="flex items-center gap-x-3">
              <SidebarTrigger variant="ghost" />
              <Search />
            </div>
            <div className="flex items-center gap-x-2">
              <ThemeSwitch />
              <ProfileDropdown />
            </div>
          </header>
          <div className="flex w-full max-w-full grow flex-col overflow-auto">
            <ReceiptSlip />
            <div className="px-4 py-4 md:p-6">{children}</div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ReceiptProvider>
  );
}
