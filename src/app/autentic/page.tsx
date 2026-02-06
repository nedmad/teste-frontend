"use client";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { FiCheckCircle, FiLoader } from "react-icons/fi";

export default function Autentic() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function start() {
      if (session?.accessToken) {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_HOST}/api/auth/login`,
          {
            token: session?.accessToken,
          },
        );
        setLoading(false);
        if (res.status == 200) {
          window.location.replace("/usuarios");
        }
      }
    }
    start();
  }, [status]);

  return (
    <>
      <main className="w-full min-h-screen bg-blue-900 flex justify-center items-center">
        <section className="w-full px-10 py-10 max-w-md bg-white rounded-lg flex flex-col items-center">
          {loading && <FiLoader className="animate-spin" size={130} />}
          {!loading && <FiCheckCircle className="text-green-600" size={130} />}
        </section>
      </main>
    </>
  );
}
