"use client";

import { useEffect, useState } from "react";
import {
  ASSIGNMENT_RESPONSE_LABEL,
  DAY_LABEL,
  getFellowAssignments,
  getProgram,
  programHoursPerWeek,
  getWeeklyHours,
} from "@/data/helpers";
import { MOCK_FELLOW_ID } from "@/data/sample";
import { Assignment, Program } from "@/types/models";

const primaryButtonClass =
  "cursor-pointer rounded-lg bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";
const secondaryButtonClass =
  "cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

function formatDate(d: string | null) {
  if (!d) return "TBD";
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

const formatDays = (p: Program) => p.days.map((d) => DAY_LABEL[d]).join(", ");
const formatTimeRange = (p: Program) => `${formatTime(p.start)} - ${formatTime(p.end)}`;

export default function FellowSchedule() {
  const [assignments, setAssignments] = useState<Assignment[]>(() => getFellowAssignments(MOCK_FELLOW_ID));
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [requestOpen, setRequestOpen] = useState(false);
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  const selected = assignments.find((a) => a.id === selectedId);
  const selectedProgram = selected ? getProgram(selected.programId) : null;

  function respond(id: string, response: "accepted" | "declined") {
    setAssignments((prev) => prev.map((a) => (a.id === id ? { ...a, response } : a)));
    setMessage(`Assignment ${response}.`);
  }

  function sendRequest() {
    setRequestOpen(false);
    setReason("");
    setMessage("Request sent!");
  }

  return (
    <div className="space-y-8 p-6">
      <header className="space-y-2">
        <h1>My Schedule</h1>
        <p>
          <strong>Total hours per week:</strong> {getWeeklyHours(assignments)}
        </p>
        <p role="status" className="min-h-6">
          {message}
        </p>
      </header>

      <section className="space-y-3">
        <h2>Assignments</h2>
        {assignments.length === 0 ? (
          <p>No assignments yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th className="px-3 py-2 text-left">Program</th>
                <th className="px-3 py-2 text-left">School</th>
                <th className="px-3 py-2 text-left">Day</th>
                <th className="px-3 py-2 text-left">Time</th>
                <th className="px-3 py-2 text-left">Status</th>
                <th className="px-3 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((a) => {
                const p = getProgram(a.programId)!;
                return (
                  <tr key={a.id}>
                    <td className="px-3 py-2">{p.name}</td>
                    <td className="px-3 py-2">{p.school}</td>
                    <td className="px-3 py-2">{formatDays(p)}</td>
                    <td className="px-3 py-2">{formatTimeRange(p)}</td>
                    <td className="px-3 py-2">{ASSIGNMENT_RESPONSE_LABEL[a.response].label}</td>
                    <td className="px-3 py-2">
                      <div className="flex gap-3">
                        <button
                          className={secondaryButtonClass}
                          aria-label={`Details for ${p.name}`}
                          onClick={() => setSelectedId(a.id)}
                        >
                          Details
                        </button>
                        {a.response === "pending" && (
                          <>
                            <button
                              className={primaryButtonClass}
                              aria-label={`Accept ${p.name}`}
                              onClick={() => respond(a.id, "accepted")}
                            >
                              Accept
                            </button>
                            <button
                              className={secondaryButtonClass}
                              aria-label={`Decline ${p.name}`}
                              onClick={() => respond(a.id, "declined")}
                            >
                              Decline
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>

      {selected && selectedProgram && (
        <section className="space-y-3">
          <h2>{selectedProgram.name} details</h2>
          <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-1">
            <dt>School</dt>
            <dd>{selectedProgram.school}</dd>
            <dt>Days</dt>
            <dd>{formatDays(selectedProgram)}</dd>
            <dt>Time</dt>
            <dd>{formatTimeRange(selectedProgram)}</dd>
            <dt>Runs</dt>
            <dd>
              {formatDate(selectedProgram.startDate)} - {formatDate(selectedProgram.endDate)}
            </dd>
            <dt>Hours per week</dt>
            <dd>{programHoursPerWeek(selectedProgram)}</dd>
            <dt>Status</dt>
            <dd>{ASSIGNMENT_RESPONSE_LABEL[selected.response].label}</dd>
          </dl>
          <button className={secondaryButtonClass} onClick={() => setSelectedId(null)}>
            Close
          </button>
        </section>
      )}

      <section className="space-y-3">
        {requestOpen ? (
          <div className="space-y-2">
            <label htmlFor="change-reason" className="block">
              Reason
            </label>
            <textarea
              id="change-reason"
              className="block w-full max-w-md p-2 border border-gray-400"
              rows={4}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            <div className="flex gap-3">
              <button className={primaryButtonClass} onClick={sendRequest} disabled={!reason.trim()}>
                Send
              </button>
              <button className={secondaryButtonClass} onClick={() => setRequestOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button className={secondaryButtonClass} onClick={() => setRequestOpen(true)}>
            Request a change
          </button>
        )}
      </section>
    </div>
  );
}
