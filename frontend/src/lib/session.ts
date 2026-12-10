import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Role } from "./roles";

export interface Session {
  id: string;
  name: string;
  role: Role;
  orgId: string | null;
}

const API = process.env.API_URL ?? "http://localhost:4000";

async function tokenCookie() {
  return (await cookies()).get("token")?.value;
}

export async function getSession(): Promise<Session | null> {
  const token = await tokenCookie();
  if (!token) return null;
  try {
    const res = await fetch(`${API}/api/v1/auth/me`, {
      headers: { cookie: `token=${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()).data as Session;
  } catch {
    return null; // backend band ho to bhi crash nahi
  }
}

export async function requireRole(role: Role): Promise<Session> {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== role) redirect("/forbidden");
  return session;
}

export async function fetchDashboard<T>(path: string): Promise<T | null> {
  const token = await tokenCookie();
  try {
    const res = await fetch(`${API}/api/v1/dashboard/${path}`, {
      headers: { cookie: `token=${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()).data as T;
  } catch {
    return null;
  }
}