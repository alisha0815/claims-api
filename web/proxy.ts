import { API_TIMEOUT_MS } from "@/lib/api";
import { getApiBaseUrl } from "@/lib/config";
import {
  ACCESS_TOKEN_COOKIE,
  type AuthTokensResponse,
  authTokensResponseSchema,
  baseCookieOptions,
  REFRESH_TOKEN_COOKIE,
  REFRESH_TOKEN_MAX_AGE,
} from "@/lib/session";
import { type NextRequest, NextResponse } from "next/server";

const PUBLIC_PATHS = ["/dev", "/auth/signout"];
const LOGGED_OUT_ONLY_PATHS = ["/login", "/signup"];

const matchPaths = (pathname: string, paths: string[]) => {
  return paths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
};

const setSessionCookies = (
  response: NextResponse,
  tokens: AuthTokensResponse,
) => {
  const remainingSeconds = Math.floor(
    (new Date(tokens.expiresAt).getTime() - Date.now()) / 1000,
  );

  response.cookies.set(ACCESS_TOKEN_COOKIE, tokens.accessToken, {
    ...baseCookieOptions,
    maxAge: Math.max(0, remainingSeconds),
  });

  response.cookies.set(REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
    ...baseCookieOptions,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });
};

const clearSessionCookies = (response: NextResponse) => {
  response.cookies.delete(ACCESS_TOKEN_COOKIE);
  response.cookies.delete(REFRESH_TOKEN_COOKIE);
};

export const proxy = async (request: NextRequest) => {
  let hasSession = request.cookies.has(ACCESS_TOKEN_COOKIE);

  const { pathname, search } = request.nextUrl;

  const isLoggedOutOnlyPath = matchPaths(pathname, LOGGED_OUT_ONLY_PATHS);

  const isPublicPath = matchPaths(pathname, PUBLIC_PATHS);

  if (isPublicPath) {
    return NextResponse.next();
  }

  const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

  let newTokens: AuthTokensResponse | null = null;
  let refreshRejected = false;

  if (!hasSession && refreshToken) {
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
        cache: "no-store",
        signal: AbortSignal.timeout(API_TIMEOUT_MS),
      });

      if (res.ok) {
        const data = authTokensResponseSchema.parse(await res.json());
        hasSession = true;

        request.cookies.set(ACCESS_TOKEN_COOKIE, data.accessToken);
        request.cookies.set(REFRESH_TOKEN_COOKIE, data.refreshToken);
        newTokens = data;
      } else if (res.status === 401) {
        refreshRejected = true;
      }
    } catch (error) {
      console.error("Token refresh failed:", error);
    }
  }

  if (isLoggedOutOnlyPath) {
    if (hasSession) {
      const response = NextResponse.redirect(new URL("/", request.url));

      if (newTokens) {
        setSessionCookies(response, newTokens);
      }
      return response;
    }

    const response = NextResponse.next();

    if (refreshRejected) {
      clearSessionCookies(response);
    }
    return response;
  }

  if (hasSession) {
    const response = NextResponse.next({
      request: { headers: request.headers },
    });

    if (newTokens) {
      setSessionCookies(response, newTokens);
    }
    return response;
  }

  const loginUrl = new URL("/login", request.url);
  if (pathname !== "/") {
    loginUrl.searchParams.set("next", pathname + search);
  }
  const response = NextResponse.redirect(loginUrl);

  if (refreshRejected) {
    clearSessionCookies(response);
  }
  return response;
};

export const config = {
  matcher: [
    // Skip static assets, or they get redirected to /login too
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico)$).*)",
  ],
};
