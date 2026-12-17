"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ShieldUser, User, Users } from "lucide-react";

import { DataTable } from "@/components/shared/data-table";
import { User as UserType } from "@/types/api";

interface UsersTableProps {
  columns: ColumnDef<UserType>[];
  data: UserType[];
}

const userTypes = [
  {
    label: "Admin",
    value: "admin",
    icon: ShieldUser,
  },
  {
    label: "Manager",
    value: "manager",
    icon: Users,
  },
  {
    label: "Staff",
    value: "staff",
    icon: User,
  },
];

export function UsersTable({ columns, data }: UsersTableProps) {
  return (
    <DataTable
      columns={columns}
      data={data}
      search={{ column: "name", placeholder: "Filter employees..." }}
      filters={[{ column: "role", title: "Role", options: userTypes }]}
    />
  );
}
