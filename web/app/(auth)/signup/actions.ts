"use server";

import { getApiBaseUrl } from "@/lib/config";
import { getSafeRedirectPath } from "@/lib/redirect";
import { authTokensResponseSchema, createSession } from "@/lib/session";
import { redirect } from "next/navigation";
import z from "zod";

const signupSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, { error: "Enter a username" })
    .max(50, { error: "Use 50 characters or fewer." }),
  password: z.string().min(8, {
    error: "Use at least 8 characters.",
  }),
});

export type SignupState = {
  fieldErrors?: Partial<Record<keyof signupInput, string[]>>;
  username: string;
  error?: string;
};

type signupInput = z.infer<typeof signupSchema>;

export const signup = async (
  _prevState: SignupState,
  formData: FormData,
): Promise<SignupState> => {
  const usernameInput = formData.get("username");
  const passwordInput = formData.get("password");

  const parsed = signupSchema.safeParse({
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

    const response = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });

    if (response.status === 409) {
      return {
        fieldErrors: { username: ["That username is taken."] },
        username,
      };
    }

    if (response.status !== 201) {
      console.error("Register API failed:", response);
      return {
        error: "Something went wrong. Try again.",
        username,
      };
    }

    const parsedBody = authTokensResponseSchema.safeParse(
      await response.json(),
    );

    if (!parsedBody.success) {
      console.error(
        "Unexpected register response:",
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
    console.error("Register API failed:", error);
    return {
      error: "Something went wrong. Try again.",
      username,
    };
  }

  redirect(getSafeRedirectPath(formData.get("next")));
};
