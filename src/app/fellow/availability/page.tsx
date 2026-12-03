"use client";
import { Fragment, useState } from "react";
import "@/styles/availability.css";

const days = ["Mon", "Tue", "Wed", "Thur", "Fri"];
const schools = ["School 1", "School 2", "School 3"];
const grades = ["Grade 1", "Grade 2", "Grade 3"];

function generateSlots(startHour: number, endHour: number): string[] {
  const slots: string[] = [];
  const startMins = startHour * 60;
  const endMins = endHour * 60;

  for (let mins = startMins; mins < endMins; mins += 30) {
    const hour = Math.floor(mins / 60) % 24;
    const min = mins % 60;

    let hour12 = hour % 12;
    let period = "AM";

    if (hour12 == 0) {
      hour12 = 12;
    }

    if (hour >= 12) {
      period = "PM";
    }

    let time = hour12 + ":";
    if (min == 0) {
      time += "00";
    } else {
      time += min;
    }
    time += " " + period;

    slots.push(time);
  }

  return slots;
}

//generating slots from 7AM to 7PM, 24 cells
const slots = generateSlots(7, 19);

export default function AvailabilityPage() {
  const [grid, setGrid] = useState(() => {
    const initialGrid = new Map<string, boolean[]>();

    for (const day of days) {
      initialGrid.set(day, Array(24).fill(false));
    }

    return initialGrid;
  });

  const [form, setForm] = useState({
    transportation: "",
    saved: false,
  });

  const [preference, setPreference] = useState({
    selectedSchools: [] as string[],
    selectedGrades: [] as string[],
  });

  function updateSlot(day: string, index: number) {
    setGrid((prev) => {
      const updatedGrid = new Map(prev);
      const daySlots = [...prev.get(day)!];
      daySlots[index] = !daySlots[index];
      updatedGrid.set(day, daySlots);
      return updatedGrid;
    });
  }

  const updateSelection = (key: "selectedSchools" | "selectedGrades", selection: string) => {
    setPreference((prev) => {
      if (prev.selectedSchools.includes(selection)) {
        return {
          ...prev,
          [key]: prev.selectedSchools.filter((item) => item !== selection),
        };
      }

      return {
        ...prev,
        [key]: [...prev.selectedSchools, selection],
      };
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      transportation: e.target.value,
    }));
  };

  return (
    <main>
      <div className="page-layout">
        <section className="availability">
          <h1>Availability</h1>
          <div className="grid">
            <div className="header-row">Time</div>

            {days.map((day) => (
              <div key={day} className="day-header">
                {day}
              </div>
            ))}

            {slots.map((slot, index) => (
              <Fragment key={slot}>
                <div className="time">{slot}</div>
                {days.map((day) => (
                  <button
                    key={day}
                    className={grid.get(day)![index] ? "booked" : "not-booked"}
                    onClick={() => updateSlot(day, index)}
                  />
                ))}
              </Fragment>
            ))}
          </div>
        </section>

        <section className="preferences">
          <h1>Preferences</h1>
          <div className="preference-field">
            <h2>Transportation</h2>
            <label>
              <input value="car" type="checkbox" checked={form.transportation === "car"} onChange={handleChange} />
              Car
            </label>

            <label>
              <input value="bike" type="checkbox" checked={form.transportation === "bike"} onChange={handleChange} />
              Bike
            </label>

            <label>
              <input value="bus" type="checkbox" checked={form.transportation === "bus"} onChange={handleChange} />
              Bus
            </label>

            <label>
              <input value="none" type="checkbox" checked={form.transportation === "none"} onChange={handleChange} />
              None
            </label>

            <h2>Schools</h2>
            {schools.map((school) => (
              <label key={school}>
                <input
                  type="checkbox"
                  checked={preference.selectedSchools.includes(school)}
                  onChange={() => updateSelection("selectedSchools", school)}
                />
                {school}
              </label>
            ))}

            <h2>Grades</h2>
            {grades.map((grade) => (
              <label key={grade}>
                <input
                  type="checkbox"
                  checked={preference.selectedGrades.includes(grade)}
                  onChange={() => updateSelection("selectedGrades", grade)}
                />
                {grade}
              </label>
            ))}
          </div>

          <button
            className="save-button"
            type="button"
            onClick={() => {
              setForm((prev) => ({ ...prev, saved: true }));
              alert("Saved!");
            }}
          >
            Save
          </button>
        </section>
      </div>
    </main>
  );
}
