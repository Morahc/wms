"use client";

import { Warehouse } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LocationButtons() {
  return (
    <div className="flex gap-2">
      <Link className={cn(buttonVariants())} href={"/locations/create"}>
        Create Location
        <Warehouse className="size-3 md:size-5" />
      </Link>
    </div>
  );
}
