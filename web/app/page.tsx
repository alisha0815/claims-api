import { getCurrentUser } from "@/lib/auth";
import { Suspense } from "react";
import { logout } from "./login/actions";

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

  if (!user) {
    return <pre>not logged in</pre>;
  }

  return (
    <div className="flex items-center gap-2">
      <pre>logged in: {user.username}</pre>
      <pre>userId: {user.id}</pre>
      <form action={logout}>
        <button type="submit" className="underline">
          Log out
        </button>
      </form>
    </div>
  );
};
