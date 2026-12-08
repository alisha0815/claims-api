import { ACCESS_TOKEN_COOKIE } from "@/lib/session";
import { type NextRequest, NextResponse } from "next/server";

const PUBLIC_PATHS = ["/dev", "/auth/signout"];
const LOGGED_OUT_ONLY_PATHS = ["/login"];

const matchPaths = (pathname: string, paths: string[]) => {
  return paths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
};

export function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(ACCESS_TOKEN_COOKIE);

  const { pathname, search } = request.nextUrl;

  const isLoggedOutOnlyPath = matchPaths(pathname, LOGGED_OUT_ONLY_PATHS);

  const isPublicPath = matchPaths(pathname, PUBLIC_PATHS);

  if (isLoggedOutOnlyPath) {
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

  const loginUrl = new URL("/login", request.url);
  if (pathname !== "/") {
    loginUrl.searchParams.set("next", pathname + search);
  }
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    // Skip static assets, or they get redirected to /login too
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico)$).*)",
  ],
};
