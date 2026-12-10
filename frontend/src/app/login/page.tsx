import { LoginForm } from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto mt-24 max-w-sm rounded border border-gray-200 p-6">
      <h1 className="mb-4 text-2xl font-semibold">Sign in to WorkSphere</h1>
      <LoginForm />
      <p className="mt-4 text-xs text-gray-500">
        Demo: member@acme.test / Password@123
      </p>
    </main>
  );
}