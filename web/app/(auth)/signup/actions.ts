"use server";

import z from "zod";

const signupSchema = z.object({
  username: z.string().trim().min(1, { error: "Enter a username" }),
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

  return { username: parsed.data.username };
};
