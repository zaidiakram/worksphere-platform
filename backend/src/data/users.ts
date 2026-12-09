import bcrypt from "bcryptjs";

export type Role = "PLATFORM_ADMIN" | "ORG_OWNER" | "PROJECT_MANAGER" | "TEAM_MEMBER";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  orgId: string | null;
  passwordHash: string;
}

const hash = bcrypt.hashSync("Password@123", 10);

export const users: User[] = [
  { id: "1", name: "Admin", email: "admin@worksphere.test", role: "PLATFORM_ADMIN", orgId: null, passwordHash: hash },
  { id: "2", name: "Olivia Owner", email: "owner@acme.test", role: "ORG_OWNER", orgId: "acme", passwordHash: hash },
  { id: "3", name: "Paul Manager", email: "pm@acme.test", role: "PROJECT_MANAGER", orgId: "acme", passwordHash: hash },
  { id: "4", name: "Mia Member", email: "member@acme.test", role: "TEAM_MEMBER", orgId: "acme", passwordHash: hash },
  { id: "5", name: "Gina Globex", email: "owner@globex.test", role: "ORG_OWNER", orgId: "globex", passwordHash: hash },
];