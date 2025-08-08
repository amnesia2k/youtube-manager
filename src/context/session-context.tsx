// components/SessionProvider.tsx
"use client";

import { createContext, useContext } from "react";

type SessionType = {
  user: {
    name: string;
    email: string;
    image?: string | null;
    id: string;
  };
  session: {
    token: string;
    userId: string;
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
    id: string;
    ipAddress?: string | null | undefined;
    userAgent?: string | null | undefined;
  };
} | null;

const SessionContext = createContext<SessionType>(null);

export const useSession = () => useContext(SessionContext);

export function SessionProvider({
  value,
  children,
}: {
  value: SessionType;
  children: React.ReactNode;
}) {
  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}
