"use client";

/* eslint-disable @typescript-eslint/no-empty-function */
import { Button } from "@/components/ui/button";
import { signIn, useSession } from "@/lib/auth-client";
import Link from "next/link";
import React from "react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";

export default function HomePage() {
  const { data } = useSession();
  const user = data?.user;

  async function handleSignIn() {
    await signIn.social(
      { provider: "google", callbackURL: "/dashboard" },
      {
        onRequest: () => {},
        onResponse: () => {},
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
        onSuccess: () => {},
      },
    );
  }
  return (
    <div className="flex h-screen flex-col items-center justify-center space-y-10">
      <div className="w-full max-w-4xl space-y-3 text-center">
        <h1 className="text-xl font-bold lg:text-3xl">
          Welcome to Youtube Manager
        </h1>
        <p className="text-muted-foreground text-sm lg:text-base">
          Manage your YouTube account with ease using this platform.
        </p>
      </div>

      {!user && (
        <div className="flex w-full max-w-md items-center justify-center">
          <Button
            size="lg"
            variant="outline"
            type="button"
            className="flex cursor-pointer items-center gap-2"
            onClick={handleSignIn}
          >
            <FcGoogle size={20} />
            Continue with Google
          </Button>
        </div>
      )}

      {user && (
        <div className="text-center">
          <h2 className="text-lg font-semibold">Hello, {user.name}!</h2>
          <p className="text-muted-foreground text-sm">
            You are logged in as {user.email}.
          </p>

          <Button
            asChild
            size="lg"
            variant="outline"
            type="button"
            className="mt-5 flex cursor-pointer items-center gap-2"
          >
            <Link href="/dashboard">
              <span>Go to Dashboard</span>
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
