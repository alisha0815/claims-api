import { cookies } from "next/headers";
import "server-only";

type SessionTokens = {
  accessToken: string;
  expiresAt: Date;
};

export const createSession = async ({
  accessToken,
  expiresAt,
}: SessionTokens) => {
  const cookieStore = await cookies();
  cookieStore.set("access_token", accessToken, {
    httpOnly: true,
    expires: expiresAt,
  });
};
