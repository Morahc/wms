"use client";

import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { Ellipsis, SquarePen, Trash, View } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Location } from "@/types/api";
import { Badge } from "@/components/ui/badge";
import { facetedFilterFn } from "@/components/shared/data-table";
import { useLocation } from "../context/location-context";
import { CopyButton } from "@/components/shared/copy-button";

export const columns: ColumnDef<Location>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "code",
    header: "Code",
    cell: ({ row: { original } }) => {
      const { code } = original;

      return <Badge variant={"code"}>{code}</Badge>;
    },
  },
  {
    accessorKey: "type",
    header: "Type",
    filterFn: facetedFilterFn,
    cell: ({ row }) => (
      <Badge variant={"outline"} className="capitalize font-medium">
        {row.original.type}
      </Badge>
    ),
  },
  {
    accessorKey: "address.city",
    header: "City",
    cell: ({ row }) => {
      const { city, state } = row.original.address;
      return (
        <span className="capitalize">
          {city}, {state}
        </span>
      );
    },
  },
  {
    accessorKey: "contactInfo.managerName",
    header: "Manager",
    cell: ({ row }) => {
      const { email, managerName, phone } = row.original.contactInfo;
      const copyClassName =
        "text-primary-foreground/75 hover:bg-primary-foreground/15 hover:text-primary-foreground";

      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger className="border-b border-dashed">{managerName}</TooltipTrigger>
            {email && phone && (
              <TooltipContent side="left" className="w-fit py-2">
                <div className="w-full space-y-1 text-xs md:text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <p>{email}</p>
                    <CopyButton value={email} label="Copy email" className={copyClassName} />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono">{phone}</p>
                    <CopyButton value={phone} label="Copy phone" className={copyClassName} />
                  </div>
                </div>
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
  {
    accessorKey: "active",
    header: "Status",
    cell: ({ row }) => {
      const active = row.original.active;
      const value = active ? "Active" : "Inactive";

      return <Badge variant={active ? "success" : "destructive"}>{value}</Badge>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const { setOpen, setCurrentRow } = useLocation();
      const current = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="data-[state=open]:bg-muted flex h-8 w-8 p-0">
              <Ellipsis size={16} />
              <span className="sr-only">Open menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="[&_[data-slot=dropdown-menu-item]]:text-xs">
            <DropdownMenuItem asChild>
              <Link href={`/locations/${current.id}`}>
                View
                <DropdownMenuShortcut>
                  <View className="size-3.5" />
                </DropdownMenuShortcut>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/locations/${current.id}/edit`}>
                Edit
                <DropdownMenuShortcut>
                  <SquarePen className="size-3.5" />
                </DropdownMenuShortcut>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                setOpen("delete");
                setCurrentRow(current);
              }}
            >
              Delete
              <DropdownMenuShortcut>
                <Trash className="size-3.5" />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
