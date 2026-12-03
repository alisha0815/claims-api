import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonShowcase } from "../design-tokens/examples";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const metadata: Metadata = {
  title: "Components",
  robots: { index: false, follow: false },
};

const ComponentsPage = () => {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="p-8">
      <h1 className="text-center text-display-md">Components</h1>
      <ButtonShowcase />
      <div className="mx-auto flex max-w-sm flex-col gap-4">
        <h2 className="py-5 text-center text-heading-lg">Card</h2>
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
            <CardDescription>Use your demo account.</CardDescription>
          </CardHeader>
          <CardContent>Form fields will go here.</CardContent>
        </Card>
      </div>

      <h2 className="py-5 text-center text-heading-lg">Input</h2>
      <div className="mx-auto flex max-w-sm flex-col gap-4">
        <Field>
          <FieldLabel htmlFor="input-default">Default</FieldLabel>
          <Input
            id="input-default"
            placeholder="POL-12345"
            aria-describedby="input-default-hint"
          />
          <FieldDescription id="input-default-hint">
            Hint text goes here.
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="input-focus">Focus (autoFocus · Tab)</FieldLabel>
          <Input id="input-focus" autoFocus />
        </Field>

        <Field data-invalid>
          <FieldLabel htmlFor="input-error">Error</FieldLabel>
          <Input
            id="input-error"
            defaultValue="abc"
            aria-invalid
            aria-describedby="input-error-message"
          />
          <FieldError id="input-error-message">Enter an amount.</FieldError>
        </Field>

        <Field data-disabled>
          <FieldLabel htmlFor="input-disabled">Disabled</FieldLabel>
          <Input id="input-disabled" defaultValue="Locked" disabled />
        </Field>
      </div>

      <h2 className="py-5 text-center text-heading-lg">Alert</h2>
      <div className="mx-auto flex max-w-sm flex-col gap-4">
        <Alert variant={"success"}>
          <AlertDescription>
            Handler created! You can sign in now!
          </AlertDescription>
        </Alert>

        <Alert variant={"destructive"}>
          <AlertDescription>
            This handler was changed by someone else.
          </AlertDescription>
        </Alert>
      </div>
    </main>
  );
};

export default ComponentsPage;
