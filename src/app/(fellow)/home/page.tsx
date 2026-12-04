import Link from "next/link";
import { MOCK_FELLOW_ID, onboardingSteps, announcements } from "@/data/sample";
import { getFellow, getWeeklyHours, ONBOARDING_STATUS_LABEL } from "@/data/helpers";

const cardClass = "rounded-xl border border-slate-200 bg-white p-5";

const linkClass =
  "rounded-lg border border-slate-200 p-4 transition hover:border-teal-700 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

export default function Page() {
  const fellow = getFellow(MOCK_FELLOW_ID);

  if (!fellow) {
    return <p>Fellow not found.</p>;
  }

  const progress = onboardingSteps.map((step) => ({
    ...step,
    status: fellow.onboarding.find((item) => item.stepId === step.id)?.status ?? "missing",
  }));

  const completedSteps = progress.filter((step) => step.status === "approved").length;

  const assignedHours = getWeeklyHours(fellow.id);
  const hoursGoal = fellow.weeklyHoursGoal;
  const hoursPercentage = hoursGoal > 0 ? (assignedHours / hoursGoal) * 100 : 0;
  const remainingHours = Math.max(0, hoursGoal - assignedHours);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 text-slate-900 sm:px-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Welcome, {fellow.name}!</h1>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className={cardClass}>
          <h2 className="text-xl font-semibold">Required Items</h2>

          <p className="mt-2 text-sm text-slate-600">
            {completedSteps} of {progress.length} requirements completed
          </p>

          {/* placeholder for progress timeline */}
          <div className="mt-4 divide-y divide-slate-200">
            {progress.map((step) => {
              const status = ONBOARDING_STATUS_LABEL[step.status];

              return (
                <div key={step.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <span className="text-sm font-medium">{step.title}</span>

                  {/*placeholder for status badge */}
                  <span className="text-sm text-slate-600">{status.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold">Weekly Assigned Hours</h2>

          <p className="mt-2 text-sm text-slate-600">Track your progress toward your weekly hours goal.</p>

          <p className="mt-5 text-4xl font-semibold text-teal-800">
            {assignedHours}
            <span className="text-xl text-slate-500"> / {hoursGoal} hours</span>
          </p>

          <progress
            className="mt-4 h-3 w-full accent-teal-800"
            value={Math.min(hoursPercentage, 100)}
            max={100}
            aria-label="Weekly assigned hours progress"
          />

          <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm text-slate-600">
            <span>{Number(hoursPercentage.toFixed(1))}% of weekly goal</span>
            <span>{remainingHours} hours remaining</span>
          </div>

          <p className="mt-5 text-sm text-slate-600">
            {hoursGoal <= 0
              ? "No weekly hours goal has been set."
              : remainingHours > 0
                ? "You have not reached your weekly assigned hours goal yet."
                : "You have reached your weekly assigned hours goal!"}
          </p>
        </section>

        <section className={`${cardClass} md:col-span-2`}>
          <h2 className="text-xl font-semibold">Announcements</h2>

          <div className="mt-2 divide-y divide-slate-200">
            {announcements.map((announcement) => (
              <article key={announcement.id} className="py-4 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold">{announcement.title}</h3>

                  <time dateTime={announcement.date} className="text-xs text-slate-500">
                    {announcement.date}
                  </time>
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-600">{announcement.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${cardClass} md:col-span-2`}>
          <h2 className="text-xl font-semibold">Quick Links</h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Link href="/availability" className={linkClass}>
              <h3 className="font-semibold text-teal-800">Update Availability →</h3>
              <p className="mt-1 text-sm text-slate-600">Manage your availability and preferences.</p>
            </Link>

            <Link href="/schedule" className={linkClass}>
              <h3 className="font-semibold text-teal-800">View Schedule →</h3>
              <p className="mt-1 text-sm text-slate-600">Review your assigned programs and schedule.</p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
