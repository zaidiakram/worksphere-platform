export type Role =
  | "PLATFORM_ADMIN"
  | "ORG_OWNER"
  | "PROJECT_MANAGER"
  | "TEAM_MEMBER";

export const roleHome: Record<Role, string> = {
  PLATFORM_ADMIN: "/admin",
  ORG_OWNER: "/owner",
  PROJECT_MANAGER: "/manager",
  TEAM_MEMBER: "/member",
};

export const roleLabel: Record<Role, string> = {
  PLATFORM_ADMIN: "Platform Admin",
  ORG_OWNER: "Organization Owner",
  PROJECT_MANAGER: "Project Manager",
  TEAM_MEMBER: "Team Member",
};

export const roleNav: Record<Role, { href: string; label: string }[]> = {
  PLATFORM_ADMIN: [{ href: "/admin", label: "Overview" }],
  ORG_OWNER: [{ href: "/owner", label: "Overview" }],
  PROJECT_MANAGER: [{ href: "/manager", label: "Overview" }],
  TEAM_MEMBER: [{ href: "/member", label: "My Tasks" }],
};