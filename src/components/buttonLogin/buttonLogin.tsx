"use client";
import { useSession, signIn } from "next-auth/react";
import { useState } from "react";
import { FiLoader } from "react-icons/fi";

export default function ButtonLogin() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);

  async function aouthentik() {
    setLoading(true);

    await signIn("authentik", {
      callbackUrl: "/autentic",
    });
  }
  return (
    <>
      <button
        onClick={aouthentik}
        className="flex justify-center rounded py-2 px-4 w-full font-bold  my-3  bg-blue-800  px-4 py-2 text-white hover:bg-blue-950 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed "
        disabled={loading}
      >
        {loading && <FiLoader className="animate-spin" size={24} />}
        {!loading && <span>Logar Com OAuth</span>}
      </button>
    </>
  );
}
