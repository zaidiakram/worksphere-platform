import Link from "next/link";
import { roleLabel, roleNav, type Role } from "@/lib/roles";
import { LogoutButton } from "./LogoutButton";
import { AiDrawer } from "@/components/ai/AiDrawer";

interface Props {
  role: Role;
  name: string;
  children: React.ReactNode;
}

export function DashboardShell({ role, name, children }: Props) {
  return (
    <div className="min-h-screen md:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-2"
      >
        Skip to content
      </a>

      <aside className="bg-gray-900 p-4 text-white md:w-60">
        <p className="text-lg font-bold">WorkSphere</p>
        <p className="mb-4 text-xs text-gray-300">{roleLabel[role]}</p>
        <nav aria-label="Main navigation">
          <ul className="flex gap-2 md:flex-col">
            {roleNav[role].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded px-3 py-2 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-gray-200 p-4">
          <span>Hello, {name}</span>
          <LogoutButton />
        </header>
        <main id="main" className="p-6">
          {children}
        </main>
      <AiDrawer /> 
      </div>
    </div>
  );
}