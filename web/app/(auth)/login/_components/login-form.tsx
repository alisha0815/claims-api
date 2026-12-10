"use client";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Suspense, use, useActionState } from "react";
import { login, type LoginState } from "../actions";

const initialState: LoginState = { username: "" };

const NextField = ({ next }: { next: Promise<string | undefined> }) => {
  const value = use(next);

  if (!value) {
    return null;
  }
  return <input type="hidden" name="next" value={value} />;
};

export const LoginForm = ({ next }: { next: Promise<string | undefined> }) => {
  const [state, formAction, pending] = useActionState(login, initialState);

  const usernameFieldError = state.fieldErrors?.username?.[0];

  const passwordFieldError = state.fieldErrors?.password?.[0];

  return (
    <form action={formAction} aria-labelledby="sign-in-title" noValidate>
      <FieldGroup>
        {state.error && (
          <Alert variant="destructive">
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}
        <Suspense fallback={null}>
          <NextField next={next} />
        </Suspense>

        <Field>
          <FieldLabel htmlFor="username">Username</FieldLabel>
          <Input
            id="username"
            name="username"
            autoComplete="username"
            defaultValue={state.username}
            autoFocus
            required
            aria-describedby={usernameFieldError ? "username-error" : undefined}
            aria-invalid={!!usernameFieldError}
          />
          <FieldError id="username-error">{usernameFieldError}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            aria-describedby={passwordFieldError ? "password-error" : undefined}
            aria-invalid={!!passwordFieldError}
          />
          <FieldError id="password-error">{passwordFieldError}</FieldError>
        </Field>
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </FieldGroup>
    </form>
  );
};
