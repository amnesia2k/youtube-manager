import { AppLayout } from "@/components/app-sidebar";
import DashboardWrapper from "@/components/dashboard-wrapper";
// import { auth } from "@/lib/auth";
// import { headers } from "next/headers";
// import { redirect } from "next/navigation";
import type React from "react";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // const session = await auth.api.getSession({
  //   headers: await headers(),
  // });

  // if (!session) {
  //   redirect("/");
  // }

  return (
    <DashboardWrapper>
      <AppLayout>{children}</AppLayout>
    </DashboardWrapper>
  );
}
