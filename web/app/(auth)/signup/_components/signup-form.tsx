import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export const SignupForm = () => {
  return (
    <form aria-labelledby="sign-up-title" noValidate>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="username">Username</FieldLabel>
          <Input
            id="username"
            name="username"
            autoComplete="username"
            autoFocus
            required
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            aria-describedby="password-hint"
          />
          <FieldDescription id="password-hint">
            At least 8 characters.
          </FieldDescription>
        </Field>

        {/* Disabled until the form has an action (PR 3) */}
        <Button type="submit" className="w-full" disabled>
          Create account
        </Button>
      </FieldGroup>
    </form>
  );
};
