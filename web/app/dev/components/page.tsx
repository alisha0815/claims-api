import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonShowcase } from "../design-tokens/examples";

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
    </main>
  );
};

export default ComponentsPage;
