import ButtonLogin from "@/components/buttonLogin/buttonLogin";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Login() {
  const token = (await cookies()).get("Pos.Token")?.value;

  if (token) {
    redirect("/usuarios");
  }
  return (
    <>
      <main className="w-full min-h-screen bg-blue-200 flex justify-center items-center">
        <section className="w-full px-10 py-10 max-w-xl bg-white rounded-lg flex flex-col items-center">
          <div className="bg-blue-950 h-32 px-2  mb-6 flex justify-center items-center rounded-full">
            <span className="text-2xl font-bold text-white">Pmedico Os</span>
          </div>
          <ButtonLogin />
        </section>
      </main>
    </>
  );
}
