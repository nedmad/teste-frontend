"use client";

import { SessionProvider, SessionProviderProps } from "next-auth/react";

export const Authentik = ({ children }: SessionProviderProps) => {
  return <SessionProvider>{children} </SessionProvider>;
};
