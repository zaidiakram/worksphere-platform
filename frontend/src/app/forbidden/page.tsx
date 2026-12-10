import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <main className="mx-auto mt-24 max-w-md text-center">
      <h1 className="text-2xl font-semibold">403: Access denied</h1>
      <p className="mt-2">You don&apos;t have permission to view this page.</p>
      <Link href="/" className="mt-4 inline-block underline">
        Go to my dashboard
      </Link>
    </main>
  );
}