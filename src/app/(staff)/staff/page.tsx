import { assignments, fellows, programs } from "@/data/sample";

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded border p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

export default function StaffDashboardPage() {
  const activeAssignments = assignments.filter((a) => a.state === "published" && a.response !== "declined");

  const totalFellows = fellows.length;

  const pendingApprovals = fellows.filter((f) => f.status === "pending").length;

  let programsNeedingFellows = 0;
  for (const program of programs) {
    const fellowsInProgram = activeAssignments.filter((a) => a.programId === program.id).length;

    if (fellowsInProgram < program.fellowsNeeded) {
      programsNeedingFellows++;
    }
  }

  let fellowsLowOnHours = 0;
  for (const fellow of fellows) {
    const theirAssignments = activeAssignments.filter((a) => a.fellowId === fellow.id).length;

    if (fellow.status == "approved" && theirAssignments == 0) {
      fellowsLowOnHours++;
    }
  }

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
