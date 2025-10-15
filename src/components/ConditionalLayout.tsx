"use client";

import { usePathname } from "next/navigation";
import Navigation from "@/components/Navigation";
import DashboardLayout from "@/components/DashboardLayout";

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  console.log(pathname);

  const isDashboard =
    pathname?.startsWith("/ar/dashboard") ||
    pathname?.startsWith("/en/dashboard");

  return isDashboard ? (
    <DashboardLayout>{children}</DashboardLayout>
  ) : (
    <>
      <Navigation />
      <main>{children}</main>
    </>
  );
}
