"use server";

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

  return { username: parsed.data.username };
};
