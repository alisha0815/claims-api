import { cookies } from "next/headers";
import "server-only";

type SessionTokens = {
  accessToken: string;
  expiresAt: Date;
  refreshToken: string;
};

// Keep in sync with Jwt:RefreshTokenDays in ClaimsApi/appsettings.json
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60;

const baseCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;

const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";

export const createSession = async ({
  accessToken,
  expiresAt,
  refreshToken,
}: SessionTokens) => {
  const cookieStore = await cookies();
  cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, {
    ...baseCookieOptions,
    expires: expiresAt,
  });

  cookieStore.set(REFRESH_TOKEN_COOKIE, refreshToken, {
    ...baseCookieOptions,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });
};
