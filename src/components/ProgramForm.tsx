"use client";

import { useEffect, useRef, useState } from "react";
import type { DayOfWeek, Program } from "@/types/models";
import { DAY_LABEL } from "@/data/helpers";

const DAYS: DayOfWeek[] = ["mon", "tue", "wed", "thu", "fri"];

type Props = {
  program: Program | null; // null = new program, otherwise the one being edited
  onSave: (program: Program) => void;
  onCancel: () => void;
};

export default function ProgramForm({ program, onSave, onCancel }: Props) {
  // a handle to the <dialog> element so we can open it
  const dialogRef = useRef<HTMLDialogElement>(null);

  // open the popup as soon as the form appears
  useEffect(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  }, []);

  // each field starts as the program's value, or empty for a new program
  const [name, setName] = useState(program?.name ?? "");
  const [school, setSchool] = useState(program?.school ?? "");
  const [days, setDays] = useState<DayOfWeek[]>(program?.days ?? []);
  const [start, setStart] = useState(program?.start ?? "");
  const [end, setEnd] = useState(program?.end ?? "");
  const [startDate, setStartDate] = useState(program?.startDate ?? "");
  const [endDate, setEndDate] = useState(program?.endDate ?? "");
  const [fellowsNeeded, setFellowsNeeded] = useState(program?.fellowsNeeded ?? 1);
  const [error, setError] = useState(""); // message shown when Save is blocked, empty = no error

  // the result is now reordered mon to friday, re-checking doesn't put it at th end anymore
  const toggleDay = (day: DayOfWeek) => {
    const next = days.includes(day) ? days.filter((d) => d !== day) : [...days, day];
    setDays(DAYS.filter((d) => next.includes(d)));
    setError(""); // they changed the days, so clear the old message
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // stop the browser from reloading the page

    // checkboxes can't use "required", so check by hand that at least one day is picked
    if (days.length === 0) {
      setError("Pick at least one day.");
      return;
    }

    onSave({
      id: program?.id ?? `prog_${Date.now()}`, // keep the id when editing, make one when new
      name,
      school,
      days,
      start,
      end,
      startDate: startDate || null, // an empty date input becomes null
      endDate: endDate || null,
      fellowsNeeded,
    });
  };

  return (
    <dialog ref={dialogRef} onClose={onCancel}>
      <form onSubmit={handleSubmit}>
        <h2>{program ? "Edit program" : "New program"}</h2>

        <div>
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
        </div>

        <div>
          <label>
            School / location
            <input value={school} onChange={(e) => setSchool(e.target.value)} required />
          </label>
        </div>

        <div>
          Days
          {DAYS.map((day) => (
            <label key={day}>
              <input type="checkbox" checked={days.includes(day)} onChange={() => toggleDay(day)} />
              {DAY_LABEL[day]}
            </label>
          ))}
          {error && <p role="alert">{error}</p>}
        </div>

        <div>
          <label>
            Start time
            <input type="time" value={start} onChange={(e) => setStart(e.target.value)} required />
          </label>
          <label>
            End time
            <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} required />
          </label>
        </div>

        <div>
          <label>
            Start date
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </label>
          <label>
            End date
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </label>
        </div>

        <div>
          <label>
            Fellows needed
            <input
              type="number"
              min={1}
              value={fellowsNeeded}
              onChange={(e) => setFellowsNeeded(Number(e.target.value))}
              required
            />
          </label>
        </div>

        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </dialog>
  );
}
