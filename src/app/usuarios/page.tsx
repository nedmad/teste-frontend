import Container from "@/components/container/container";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import UsuariosTable from "./components/usuarioTable";

export default async function Usuarios() {
  const token = (await cookies()).get("Pos.Token")?.value;

  if (!token) {
    redirect("/login");
  }

  return (
    <>
      <main className="min-h-screen">
        <Container>
          <UsuariosTable token={token} />
        </Container>
      </main>
    </>
  );
}
