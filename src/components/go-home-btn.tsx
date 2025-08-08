"use client";

import { Button } from "@/components/ui/button";

export function GoHomeButton() {
  const goHome = () => {
    window.location.href = "/";
  };

  return (
    <Button
      size="lg"
      variant="outline"
      onClick={goHome}
      className="cursor-pointer"
    >
      Go Home to Login
    </Button>
  );
}
