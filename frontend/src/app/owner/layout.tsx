import { requireRole } from "@/lib/session";
import { DashboardShell } from "@/components/layout/DashboardShell";

export default async function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireRole("ORG_OWNER");
  return (
    <DashboardShell role="ORG_OWNER" name={session.name}>
      {children}
    </DashboardShell>
  );
}