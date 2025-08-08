import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import React from "react";
import { GoHomeButton } from "./go-home-btn";

export default async function DashboardWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // console.log(session, null, 2);

  if (!session) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center space-y-5 text-center">
        <p className="text-lg">You must be logged in to view the dashboard.</p>

        <GoHomeButton />
      </div>
    );
  }

  return <div>{children}</div>;
}
