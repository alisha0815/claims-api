"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signup, SignupState } from "../actions";
import { Suspense, useActionState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { NextField } from "../../_components/next-field";

const initialState: SignupState = { username: "" };

export const SignupForm = ({ next }: { next: Promise<string | undefined> }) => {
  const [state, formAction, pending] = useActionState(signup, initialState);

  const usernameFieldError = state.fieldErrors?.username?.[0];

  const passwordFieldError = state.fieldErrors?.password?.[0];

  return (
    <form action={formAction} aria-labelledby="sign-up-title" noValidate>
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
            autoFocus
            required
            defaultValue={state.username}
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
            autoComplete="new-password"
            required
            aria-describedby={
              passwordFieldError ? "password-error" : "password-hint"
            }
            aria-invalid={!!passwordFieldError}
          />
          {passwordFieldError ? (
            <FieldError id="password-error">{passwordFieldError}</FieldError>
          ) : (
            <FieldDescription id="password-hint">
              At least 8 characters.
            </FieldDescription>
          )}
        </Field>

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Creating account…" : "Create account"}
        </Button>
      </FieldGroup>
    </form>
  );
};
