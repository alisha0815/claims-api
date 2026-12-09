import { API_TIMEOUT_MS, apiFetch } from "@/lib/api";
import { getApiBaseUrl } from "@/lib/config";
import { deleteSession, REFRESH_TOKEN_COOKIE } from "@/lib/session";
import { cookies } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import "server-only";
import { z } from "zod";

const currentUserSchema = z.object({
  id: z.number(),
  username: z.string(),
  role: z.string(),
});

export type CurrentUser = z.infer<typeof currentUserSchema>;

export const getCurrentUser = async (): Promise<CurrentUser | null> => {
  try {
    const res = await apiFetch("/api/auth/me");

    if (!res || res.status === 401) {
      redirect("/auth/signout");
    }

    if (!res.ok) {
      console.error("Failed to get current user:", res.status);
      return null;
    }

    const parsed = currentUserSchema.safeParse(await res.json());

    if (!parsed.success) {
      console.error("Unexpected /me response:", z.flattenError(parsed.error));
      return null;
    }

    return parsed.data;
  } catch (error) {
    unstable_rethrow(error);
    console.error("Failed to get current user:", error);
    return null;
  }
};

// Cookies are cleared even if revoking fails
export const signOut = async () => {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

  if (refreshToken) {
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
  }

  await deleteSession();
};
