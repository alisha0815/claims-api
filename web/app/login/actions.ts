"use server";

import { getApiBaseUrl } from "@/lib/config";
import { getSafeRedirectPath } from "@/lib/redirect";
import { createSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { z } from "zod";

const loginSchema = z.object({
  username: z.string().trim().min(1, { error: "Enter your username." }),
  password: z.string().min(1, { error: "Enter your password." }),
});

type LoginInput = z.infer<typeof loginSchema>;

const loginResponseSchema = z.object({
  accessToken: z.string().min(1),
  expiresAt: z.iso.datetime({ offset: true }),
  refreshToken: z.string().min(1),
});

export type LoginState = {
  fieldErrors?: Partial<Record<keyof LoginInput, string[]>>;
  username: string;
  error?: string;
};

export const login = async (
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> => {
  const usernameInput = formData.get("username");
  const passwordInput = formData.get("password");

  const parsed = loginSchema.safeParse({
    username: usernameInput ?? "",
    password: passwordInput ?? "",
  });

  if (!parsed.success) {
    return {
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      username: String(usernameInput ?? ""),
    };
  }

  const { username } = parsed.data;

  try {
    const baseUrl = getApiBaseUrl();

    const response = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });

    if (response.status === 401) {
      return {
        error: "Username or password is wrong. Try again.",
        username,
      };
    }

    if (!response.ok) {
      console.error("Login API failed:", response.status);
      return {
        error: "Something went wrong. Try again.",
        username,
      };
    }

    const parsedBody = loginResponseSchema.safeParse(await response.json());

    if (!parsedBody.success) {
      console.error(
        "Unexpected login response:",
        z.flattenError(parsedBody.error),
      );
      return {
        error: "Something went wrong. Try again.",
        username,
      };
    }

    const { accessToken, expiresAt, refreshToken } = parsedBody.data;

    await createSession({
      accessToken,
      expiresAt: new Date(expiresAt),
      refreshToken,
    });
  } catch (error) {
    console.error("Login request failed:", error);
    return {
      error: "Something went wrong. Try again.",
      username,
    };
  }

  const next = formData.get("next");
  const redirectUrl = getSafeRedirectPath(next);

  redirect(redirectUrl);
};
