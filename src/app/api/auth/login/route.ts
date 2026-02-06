import axios from "axios";
import { error } from "console";
import { NextResponse } from "next/server";



export async function POST(request: Request) {
    const { token } = await request.json();

    if (!token) {
        return NextResponse.json({ "erro": "Erro ao enviar token" }, { status: 403 })
    }

    try {
        const resAxios = await axios.post(
            "https://api.pmedico.dev/auth/v3/login_pos_openid",
            new URLSearchParams({
                token: token,
            }),
            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
            },
        );
        const response = NextResponse.json({ "sucesso": "Login efetuado com sucesso" })
        const tokenAcesso = resAxios.data.access_token
        const diaExpiracaoToken = 60 * 60 * 24 // 1 dia


        response.cookies.set("Pos.Token", tokenAcesso, {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            path: "/",
            maxAge: diaExpiracaoToken,
        })
        return response

    } catch (error) {
        if (axios.isAxiosError(error)) {
            return NextResponse.json(error, { status: error.response?.status })

        }
    }
}
