import { apiFetch } from "@/lib/api";
import { unstable_rethrow } from "next/navigation";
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

    if (!res) {
      return null;
    }

    if (res.status === 401) {
      return null;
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
