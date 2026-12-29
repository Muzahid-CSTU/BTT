import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedRoutes = ["/product", "/profile", "/admin"];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected) {
    const sessionToken =
      request.cookies.get("better-auth.session_token")?.value ||
      request.cookies.get("__Secure-better-auth.session_token")?.value;

    if (!sessionToken) {
      const fullPath = `${pathname}${search}`;
      const signinUrl = new URL(
        `/signin?callbackUrl=${encodeURIComponent(fullPath)}`,
        request.url
      );

      return NextResponse.redirect(signinUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/product/:path*", "/profile/:path*", "/admin/:path*"],
};
