import { signOut } from "@/lib/auth";
import { redirect } from "next/navigation";

export const GET = async () => {
  await signOut();
  redirect("/login");
};
