import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import LocationForm from "@/features/location/components/location-form";
import { cn } from "@/lib/utils";
import { locations } from "@/features/location/data";

export default async function EditLocation(props: PageProps<"/locations/[locationId]/edit">) {
  const { locationId } = await props.params;

  const initialData = locations.find((item) => item.id === locationId);

  if (!initialData) {
    return notFound();
  }
  return (
    <div className="space-y-6">
      <Link href={"/locations"} className={cn(buttonVariants({ variant: "link" }), "text-sm")}>
        <ArrowLeft /> Back to Locations
      </Link>
      <div>
        <h2 className="page-title">Edit Location</h2>
        <p className="text-muted-foreground">Update information for {initialData.name}</p>
      </div>
      <LocationForm initialData={initialData} locationId={initialData.id} />
    </div>
  );
}
