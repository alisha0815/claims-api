import { getCurrentUser } from "@/lib/auth";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2">
      <h1 className="text-3xl font-semibold">Claims</h1>
      <Suspense fallback={null}>
        <SessionStatus />
      </Suspense>
    </main>
  );
}

// Dev-only session check until the real design is in place
const SessionStatus = async () => {
  const user = await getCurrentUser();

  return <pre>{user ? `logged in: ${user.username}` : "not logged in"}</pre>;
};
