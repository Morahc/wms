import UserProvider from "@/features/user/context/user-context";

export default async function EmployeesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <UserProvider>{children}</UserProvider>;
}
