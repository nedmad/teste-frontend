"use client";
import { useListaUsuarios } from "@/hook/useListaUsuarios";
import { UsuarioPos } from "@/types/usuarioPos";
import { AxiosError } from "axios";
import { FiLoader } from "react-icons/fi";

export default function UsuariosTable({ token }: { token: string }) {
  const { query } = useListaUsuarios(token);
  if (query.isError) {
    const error = query.error as AxiosError;
    if (error.response?.status === 401) {
      throw new Error("Sem autorizacao");
    }
  }
  const usuarios = query.data as UsuarioPos[] | undefined;

  return (
    <>
      <section className="mt-30 w-full">
        <table className="w-full  table-auto text-left text-gray-600 rounded bg-gray-200">
          <thead>
            <tr>
              <th className="py-3 px-3">Nome</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3">Data de Criação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-400  bg-gray-100 ">
            {usuarios?.map((usr) => (
              <tr
                key={usr.nome}
                className=" last:rounded hover:bg-gray-300 transition duration-300"
              >
                <th className="py-2 px-3  ">{usr.nome}</th>
                <th className="py-2 px-3">
                  <button
                    className={`px-2 py-1 rounded ${usr.ativo ? "bg-green-400" : "bg-red-400"}`}
                  >
                    {usr.ativo ? "Ativo" : "Inativo"}
                  </button>
                </th>
                <th className="py-2 px-3">
                  {new Date(usr.usuarioaltdh).toLocaleDateString("pt-BR")}
                </th>
              </tr>
            ))}
          </tbody>
        </table>
        {query.isLoading && (
          <div className="flex justify-center mt-3">
            <FiLoader className="animate-spin " size={55} />
          </div>
        )}
      </section>
    </>
  );
}
