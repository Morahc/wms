import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import UserForm from "@/features/user/components/user-form";
import { cn } from "@/lib/utils";

export default function CreateEmployeePage() {
  return (
    <div className="space-y-4 md:space-y-6">
      <Link
        href={"/employees"}
        className={cn(buttonVariants({ variant: "link" }), "text-xs md:text-sm")}
      >
        <ArrowLeft /> Back to Employees
      </Link>
      <div>
        <h2 className="page-title">Create employee</h2>
        <p className="text-sm md:text-base text-muted-foreground">
          Add a new employee to your organization
        </p>
      </div>
      <UserForm />
    </div>
  );
}
