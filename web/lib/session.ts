import { cookies } from "next/headers";
import "server-only";

type SessionTokens = {
  accessToken: string;
  expiresAt: Date;
  refreshToken: string;
};

// Keep in sync with Jwt:RefreshTokenDays in ClaimsApi/appsettings.json
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60;

export const createSession = async ({
  accessToken,
  expiresAt,
  refreshToken,
}: SessionTokens) => {
  const cookieStore = await cookies();
  cookieStore.set("access_token", accessToken, {
    httpOnly: true,
    expires: expiresAt,
  });

  cookieStore.set("refresh_token", refreshToken, {
    httpOnly: true,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });
};
