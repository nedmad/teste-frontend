import NextAuth from "next-auth"
import AuthentikProvider from "next-auth/providers/authentik";

export const authOptions = NextAuth(
    {

        providers: [
            AuthentikProvider({
                clientId: process.env.AUTHENTIK_CLIENT_ID as string,
                clientSecret: process.env.AUTHENTIK_CLIENT_SECRET as string,
                issuer: process.env.AUTHENTIK_ISSUER as string,
            }),

        ], callbacks: {
            async jwt({ token, account }) {
                // 👉 Aqui vem o token do Authentik
                if (account) {
                    token.accessToken = account.access_token;
                    token.idToken = account.id_token;
                    token.refreshToken = account.refresh_token;
                }
                return token;
            },

            async session({ session, token }) {
                // 👉 Expondo o token para o frontend
                session.accessToken = token.accessToken as string;
                session.idToken = token.idToken as string;
                return session;
            }
        },
        secret: process.env.NEXTAUTH_SECRET,
        debug: true,
    }
)

export { authOptions as GET, authOptions as POST }