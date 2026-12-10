import { requireRole } from "@/lib/session";
import { DashboardShell } from "@/components/layout/DashboardShell";

export default async function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireRole("PROJECT_MANAGER");
  return (
    <DashboardShell role="PROJECT_MANAGER" name={session.name}>
      {children}
    </DashboardShell>
  );
}