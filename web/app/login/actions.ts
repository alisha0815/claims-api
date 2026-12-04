"use server";

import { getApiBaseUrl } from "@/lib/config";
import { z } from "zod";

const loginSchema = z.object({
  username: z.string().trim().min(1, { error: "Enter your username." }),
  password: z.string().min(1, { error: "Enter your password." }),
});

type LoginInput = z.infer<typeof loginSchema>;

export type LoginState = {
  fieldErrors?: Partial<Record<keyof LoginInput, string[]>>;
  username: string;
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

  const baseUrl = getApiBaseUrl();

  const response = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parsed.data),
    cache: "no-store",
  });

  console.log({ response });

  console.log(response.status);

  console.log(await response.json());

  return { username: parsed.data.username };
};
