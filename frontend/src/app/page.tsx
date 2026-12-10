
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { roleHome } from "@/lib/roles";

export default async function Home() {
  const session = await getSession();
  redirect(session ? roleHome[session.role] : "/login");
}