import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/client";
import { NextAuthOptions } from "next-auth";


const adapter = PrismaAdapter(prisma);


export const options: NextAuthOptions = {
    adapter: adapter,
    secret: process.env.NEXTAUTH_SECRET,
    session: {
        strategy: "jwt",
    },
    debug: process.env.NODE_ENV === "development",
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.userId = user.id
            }
            return token;
        },
        async session({ session, token }) {
            if (token && 'userId' in token) {
                session.user.id = String(token.userId)
            }
            return session;
        }
    }
}