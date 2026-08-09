import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { logger } from "./logger";

if (!process.env.NEXTAUTH_SECRET) {
  throw new Error("Missing NEXTAUTH_SECRET. Please set it in environment variables.");
}

if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
  throw new Error("Missing admin credentials. Please set ADMIN_USERNAME and ADMIN_PASSWORD.");
}

const adminUsername = process.env.ADMIN_USERNAME;
const adminPassword = process.env.ADMIN_PASSWORD;

export const authConfig = {
  providers: [
    CredentialsProvider({
      name: "Admin Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "admin" },
        password: { label: "Password", type: "password", placeholder: "••••••••" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        const isValid =
          credentials.username === adminUsername &&
          credentials.password === adminPassword;

        if (!isValid) {
          return null;
        }

        return {
          id: "admin",
          name: "Administrator",
          email: `${adminUsername}@example.com`,
          role: "admin",
        };
      },
    }),
  ],
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id;
        token.role = user.role ?? "admin";
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session?.user) {
        session.user.id = token.id as string;
        (session.user as any).role = token.role as string;
      }
      return session;
    },
    async redirect({ url, baseUrl }: any) {
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      return baseUrl;
    },
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60,    // Refresh every 24 hours
  },
  jwt: {
    maxAge: 30 * 24 * 60 * 60,
    secret: process.env.NEXTAUTH_SECRET,
  },
  secret: process.env.NEXTAUTH_SECRET,
  trustHost: true,
  debug: process.env.NODE_ENV === "development",
  events: {
    async signIn({ user }: any) {
      logger.info("User signed in", { userId: user.id });
    },
    async signOut() {
      logger.info("User signed out");
    },
  },
};

const handler = NextAuth(authConfig);

export const { auth, signIn, signOut } = handler;
export const GET = handler;
export const POST = handler;
