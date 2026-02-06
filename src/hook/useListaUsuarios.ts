"use client"
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";



async function fetchUsuarios(token: string) {
    const res = await axios.get("https://api.pmedico.dev/usuario_online/v2/usuariospis", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data


}

export function useListaUsuarios(token: string) {
    const query = useQuery({
        queryFn: async () => fetchUsuarios(token),
        queryKey: ["usuarios-pos"],
        staleTime: 1000 * 5 * 60, // 5 min
        select: (data) => data.data,
        retry: false

    })
    return { query }
}