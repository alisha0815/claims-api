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

      <h2 className="py-5 text-center text-heading-lg">Card</h2>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Use your demo account.</CardDescription>
        </CardHeader>
        <CardContent>Form fields will go here.</CardContent>
      </Card>
    </main>
  );
};

export default ComponentsPage;
