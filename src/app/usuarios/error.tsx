"use client";
import ButtonLogin from "@/components/buttonLogin/buttonLogin";
import axios from "axios";
import { useEffect } from "react";

export default function ErrorUsuarios({ error }: { error: Error }) {
  useEffect(() => {
    if (error.message == "unauthorized") {
      axios.post(`${process.env.NEXT_PUBLIC_HOST}/api/auth/logout`);
    }
  }, []);
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg text-center">
        <h1 className="text-2xl font-bold text-blue-950">
          Acesso não autorizado
        </h1>

        <p className="mt-4 text-gray-600">
          Sua sessão expirou ou você não tem permissão para acessar esta página.
        </p>

        <ButtonLogin />
      </div>
    </main>
  );
}
