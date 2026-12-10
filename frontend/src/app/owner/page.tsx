import { fetchDashboard } from "@/lib/session";

export default async function OwnerPage() {
  const stats = await fetchDashboard<Record<string, number>>("owner");
  if (!stats) {
    return <p role="alert">Could not load dashboard. Please try again later.</p>;
  }
  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Organization Overview</h1>
      <dl className="grid gap-4 sm:grid-cols-3">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="rounded border border-gray-200 p-4">
            <dt className="text-sm text-gray-500">{key}</dt>
            <dd className="text-2xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}