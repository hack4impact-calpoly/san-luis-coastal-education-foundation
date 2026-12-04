//what a timeline step must include
type TimelineStep = {
  id: string;
  title: string;
  status: "completed" | "current" | "upcoming";
};

type ProgressTimelineProps = {
  steps: TimelineStep[];
};

const statusStyles: Record<TimelineStep["status"], string> = {
  completed: "border-green-300 bg-green-50 text-green-800",
  current: "border-blue-300 bg-blue-50 text-blue-800",
  upcoming: "border-slate-300 bg-slate-50 text-slate-600",
};

export default function ProgressTimeline({ steps }: ProgressTimelineProps) {
  return (
    <ol className="space-y-3">
      {steps.map((step) => (
        <li key={step.id} className={`rounded-lg border p-4 ${statusStyles[step.status]}`}>
          <p className="font-medium">{step.title}</p>
          <p className="text-sm capitalize">{step.status}</p>
        </li>
      ))}
    </ol>
  );
}
