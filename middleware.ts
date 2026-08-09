import { getToken } from "next-auth/jwt";
import { NextResponse, NextRequest } from "next/server";
import { logger } from "@/src/lib/logger";

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const method = request.method;

  if (pathname.startsWith("/admin")) {
    logger.info(`${method} ${pathname}${searchParams.toString() ? '?' + searchParams.toString() : ''}`);

    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
      secureCookie: process.env.NODE_ENV === "production",
    });

    if (!token) {
      logger.warn(`Unauthorized access attempt to ${pathname}`);
      return NextResponse.redirect(new URL("/auth/signin", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
