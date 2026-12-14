import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "./_components/login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

const linkClassName = "text-foreground underline underline-offset-4";

const SignupLink = async ({ next }: { next: Promise<string | undefined> }) => {
  const value = await next;
  const href = value
    ? `/signup?${new URLSearchParams({ next: value })}`
    : "/signup";

  return (
    <Link href={href} className={linkClassName}>
      Sign up
    </Link>
  );
};

const LoginPage = ({ searchParams }: PageProps<"/login">) => {
  const next = searchParams.then(({ next }) =>
    typeof next === "string" ? next : undefined,
  );

  return (
    <div className="grid gap-section lg:grid-cols-[1fr_420px] lg:gap-14">
      <div className="flex flex-col gap-4 lg:pt-6">
        <h1 className="text-display-lg">Something went wrong on your trip?</h1>
        <p className="text-body-lg text-muted-foreground">
          Report a lost suitcase, a delayed flight or a stolen phone and follow
          the claim until it is decided.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2 id="sign-in-title">Sign in</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LoginForm next={next} />
        </CardContent>
        <CardFooter className="justify-center text-sm text-muted-foreground">
          <p>
            Don&apos;t have an account?{" "}
            <Suspense
              fallback={
                <Link href="/signup" className={linkClassName}>
                  Sign up
                </Link>
              }
            >
              <SignupLink next={next} />
            </Suspense>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginPage;
