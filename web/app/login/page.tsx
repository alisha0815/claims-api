import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import type { Metadata } from "next";
import { LoginForm } from "./_components/login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

const LoginPage = () => {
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
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
