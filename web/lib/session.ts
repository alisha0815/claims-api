import { cookies } from "next/headers";
import "server-only";

export const createSession = async (accessToken: string) => {
  const cookieStore = await cookies();
  cookieStore.set("access_token", accessToken, { httpOnly: true });
};
