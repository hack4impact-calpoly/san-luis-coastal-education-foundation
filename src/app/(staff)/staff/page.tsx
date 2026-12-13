import { fellows } from "@/data/sample";
import { getCoverage, getFellowAssignments, getWeeklyHours } from "@/data/helpers";

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded border p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

export default function StaffDashboardPage() {
  const totalFellows = fellows.length;

  const pendingApprovals = fellows.filter((f) => f.status === "pending").length;

  const programsNeedingFellows = getCoverage("published").filter((c) => c.filled < c.needed).length;

  const fellowsLowOnHours = fellows.filter(
    (f) => f.status === "approved" && getWeeklyHours(getFellowAssignments(f.id)) < f.weeklyHoursGoal,
  ).length;

  return (
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Staff Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card label="Total Fellows" value={totalFellows} />
        <Card label="Pending Approvals" value={pendingApprovals} />
        <Card label="Programs Needing Fellows" value={programsNeedingFellows} />
        <Card label="Fellows Low on Hours" value={fellowsLowOnHours} />
      </div>
    </main>
  );
}
