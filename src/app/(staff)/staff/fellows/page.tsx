import { assignments, fellows, programs } from "@/data/sample";

function toHours(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours + minutes / 60;
}

function getAssignedHours(fellowId: string) {
  let total = 0;
  for (const assignment of assignments) {
    if (assignment.fellowId !== fellowId) continue;
    if (assignment.state !== "published") continue;
    if (assignment.response === "declined") continue;

    const program = programs.find((p) => p.id === assignment.programId);
    if (program) {
      const sessionLength = toHours(program.end) - toHours(program.start);
      total += sessionLength * program.days.length;
    }
  }
  return total;
}

export default function FellowsPage() {
  return (
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Fellows</h1>
      <table className="w-full border text-left">
        <thead>
          <tr className="border-b" bg-gray-100>
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Status</th>
            <th className="p-2">Assigned Hours</th>
          </tr>
        </thead>
        <tbody>
          {fellows.map((fellow) => (
            <tr key={fellow.id} className="border-b">
              <td className="p-2">{fellow.name}</td>
              <td className="p-2">{fellow.email}</td>
              <td className="p-2">
                <span>{fellow.status}</span>
              </td>
              <td className="p-2">{getAssignedHours(fellow.id)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
