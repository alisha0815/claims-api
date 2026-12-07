"use server";

import { API_TIMEOUT_MS } from "@/lib/api";
import { getApiBaseUrl } from "@/lib/config";
import { deleteSession, REFRESH_TOKEN_COOKIE } from "@/lib/session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const logout = async () => {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

  if (!refreshToken) {
    await deleteSession();
    redirect("/login");
  }

  try {
    const res = await fetch(`${getApiBaseUrl()}/api/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
    });

    if (!res.ok) {
      console.error("Logout API failed:", res.status);
    }
  } catch (error) {
    console.error("Logout request failed:", error);
  }

  await deleteSession();
  redirect("/login");
};
