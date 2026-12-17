"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { RackMark } from "@/components/brand/rack-mark";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { site } from "@/config/site";
import { navGroup } from "./data";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="floating" {...props}>
      <SidebarHeader>
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md p-1 outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <RackMark />
          <span className="truncate font-display text-[0.95rem] font-extrabold text-sidebar-accent-foreground group-data-[collapsible=icon]:hidden">
            {site.name}
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {navGroup.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel className="text-sidebar-foreground/60 uppercase tracking-wider text-[0.65rem]">
              {item.title}
            </SidebarGroupLabel>
            <SidebarMenu>
              {item.items.map((item) => {
                // Active on the item's page and any page below it
                const active = pathname === item.url || pathname.startsWith(`${item.url}/`);

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      asChild
                      active={active}
                      // The active item gets an orange "beam" along its left edge
                      className="relative data-[active=true]:before:absolute data-[active=true]:before:inset-y-1.5 data-[active=true]:before:left-0 data-[active=true]:before:w-[3px] data-[active=true]:before:rounded-r-full data-[active=true]:before:bg-beam"
                    >
                      <Link href={item.url}>
                        {item.icon && <item.icon />}
                        {item.title}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
