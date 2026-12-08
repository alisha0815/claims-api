import { ACCESS_TOKEN_COOKIE } from "@/lib/session";
import { type NextRequest, NextResponse } from "next/server";

const PUBLIC_PATHS = ["/dev", "/auth/signout"];
const LOGGED_OUT_PATHS = ["/login"];

export function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(ACCESS_TOKEN_COOKIE);

  const pathname = request.nextUrl.pathname;

  const matchPaths = (paths: string[]) => {
    return paths.some(
      (path) => pathname === path || pathname.startsWith(`${path}/`),
    );
  };

  const isOnlyLoggedOutPath = matchPaths(LOGGED_OUT_PATHS);

  const isPublicPath = matchPaths(PUBLIC_PATHS);

  if (isOnlyLoggedOutPath) {
    if (hasSession) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  if (isPublicPath) {
    return NextResponse.next();
  }

  if (hasSession) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: [
    // Skip static assets, or they get redirected to /login too
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico)$).*)",
  ],
};
