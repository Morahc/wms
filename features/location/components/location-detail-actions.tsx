"use client";

import Link from "next/link";
import { Pencil, Trash } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Location } from "@/types/api";
import { useLocation } from "../context/location-context";

export function LocationDetailActions({ location }: { location: Location }) {
  const { setOpen, setCurrentRow } = useLocation();

  return (
    <div className="flex gap-2">
      <Link
        href={`/locations/${location.id}/edit`}
        className={buttonVariants({ size: "sm", variant: "outline" })}
      >
        <Pencil />
        Edit
      </Link>
      <Button
        size={"sm"}
        variant={"destructive"}
        onClick={() => {
          setCurrentRow(location);
          setOpen("delete");
        }}
      >
        <Trash />
        Delete
      </Button>
    </div>
  );
}
