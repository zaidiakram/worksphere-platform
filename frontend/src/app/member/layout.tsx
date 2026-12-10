import { requireRole } from "@/lib/session";
import { DashboardShell } from "@/components/layout/DashboardShell";

export default async function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireRole("TEAM_MEMBER");
  return (
    <DashboardShell role="TEAM_MEMBER" name={session.name}>
      {children}
    </DashboardShell>
  );
}