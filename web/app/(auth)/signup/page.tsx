import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { Metadata } from "next";
import Link from "next/link";
import { SignupForm } from "./_components/signup-form";

export const metadata: Metadata = {
  title: "Create account",
};

const SignupPage = ({ searchParams }: PageProps<"/signup">) => {
  const next = searchParams.then(({ next }) =>
    typeof next === "string" ? next : undefined,
  );

  return (
    <div className="grid gap-section lg:grid-cols-[1fr_420px] lg:gap-14">
      <div className="flex flex-col gap-4 lg:pt-6">
        <h1 className="text-display-lg">Something went wrong on your trip?</h1>
        <p className="text-body-lg text-muted-foreground">
          Create an account to report a claim and follow it until it is decided.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2 id="sign-up-title">Create account</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <SignupForm next={next} />
        </CardContent>
        <CardFooter className="justify-center text-sm text-muted-foreground">
          <p>
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-foreground underline underline-offset-4"
            >
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default SignupPage;
