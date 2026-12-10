import { requireRole } from "@/lib/session";
import { DashboardShell } from "@/components/layout/DashboardShell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireRole("PLATFORM_ADMIN");
  return (
    <DashboardShell role="PLATFORM_ADMIN" name={session.name}>
      {children}
    </DashboardShell>
  );
}