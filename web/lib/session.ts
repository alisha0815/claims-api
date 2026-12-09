import { cookies } from "next/headers";
import "server-only";
import { z } from "zod";

type SessionTokens = {
  accessToken: string;
  expiresAt: Date;
  refreshToken: string;
};

export const authTokensResponseSchema = z.object({
  accessToken: z.string().min(1),
  expiresAt: z.iso.datetime({ offset: true }),
  refreshToken: z.string().min(1),
});

export type AuthTokensResponse = z.infer<typeof authTokensResponseSchema>;

// Keep in sync with Jwt:RefreshTokenDays in ClaimsApi/appsettings.json
export const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60;

export const baseCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;

export const ACCESS_TOKEN_COOKIE = "access_token";
export const REFRESH_TOKEN_COOKIE = "refresh_token";

export const createSession = async ({
  accessToken,
  expiresAt,
  refreshToken,
}: SessionTokens) => {
  const cookieStore = await cookies();
  cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, {
    ...baseCookieOptions,
    // Relative maxAge, so the browser's clock does not decide when it expires
    maxAge: Math.max(0, Math.floor((expiresAt.getTime() - Date.now()) / 1000)),
  });

  cookieStore.set(REFRESH_TOKEN_COOKIE, refreshToken, {
    ...baseCookieOptions,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });
};

export const deleteSession = async () => {
  const cookieStore = await cookies();

  cookieStore.delete(REFRESH_TOKEN_COOKIE);
  cookieStore.delete(ACCESS_TOKEN_COOKIE);
};
