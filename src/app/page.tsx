"use client";
import { useSession, signIn } from "next-auth/react";
import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { data: session, status } = useSession();

  useEffect(() => {
    redirect("/login");
  }, []);
  return <></>;
}
