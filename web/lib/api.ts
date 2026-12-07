import { getApiBaseUrl } from "@/lib/config";
import { ACCESS_TOKEN_COOKIE } from "@/lib/session";
import { cookies } from "next/headers";
import "server-only";

export const apiFetch = async (path: `/${string}`, init: RequestInit = {}) => {
  const cookieStore = await cookies();

  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;

  if (!accessToken) {
    return null;
  }

  const baseUrl = getApiBaseUrl();

  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${accessToken}`);

  return await fetch(`${baseUrl}${path}`, {
    ...init,
    headers,
  });
};
