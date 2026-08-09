import NextAuth, { type AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { logger } from "./logger";

const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET || "dev-secret";
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "password";

if (!process.env.NEXTAUTH_SECRET) {
  logger.warn("NEXTAUTH_SECRET is missing; using fallback secret.");
}
if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
  logger.warn("ADMIN_USERNAME or ADMIN_PASSWORD are missing; using default credentials.");
}

const adminUsername = ADMIN_USERNAME;
const adminPassword = ADMIN_PASSWORD;

export const authConfig: AuthOptions = {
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
    secret: NEXTAUTH_SECRET,
  },
  secret: NEXTAUTH_SECRET,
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
