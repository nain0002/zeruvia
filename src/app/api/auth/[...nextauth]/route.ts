import NextAuth, { AuthOptions } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
  // @ts-ignore - PrismaAdapter types mismatch in some versions but functionally correct
  adapter: PrismaAdapter(prisma),
  providers: [
    // Using Credentials for demonstration purposes since we don't have OAuth secrets.
    // In production, DiscordProvider or GoogleProvider would be added here.
    CredentialsProvider({
      name: "Demo Login",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "demo@zeruvia.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email) return null;

        let user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        if (!user) {
          // Auto-create for demo purposes
          user = await prisma.user.create({
            data: {
              email: credentials.email,
              name: "Demo User",
            }
          });
        }

        return { id: user.id, email: user.email, name: user.name };
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        (session.user as any).id = token.sub;
      }
      return session;
    }
  }
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
