"use client"; // we're using state now, so this must be a client component

import { useState } from "react";
import type { Program } from "@/types/models";
import { programs } from "@/data/sample";
import { DAY_LABEL } from "@/data/helpers";

export default function Page() {
  //list starts with sample data, saving (callign setlist) whenever we save
  const [list, setList] = useState<Program[]>(programs);

  // which form is open?:
  // Program -> edit form for the program
  // "new" -> empty form
  // null -> no form
  const [editing, setEditing] = useState<Program | "new" | null>(null);

  return (
    <div>
      <h1>Programs</h1>

      <button onClick={() => setEditing("new")}>New program</button>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>School</th>
            <th>Days</th>
            <th>Time</th>
            <th>Fellows needed</th>
          </tr>
        </thead>
        <tbody>
          {/* one row per program */}
          {list.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.school}</td>
              {/* ["tue","thu"] becomes "Tue, Thu" */}
              <td>{p.days.map((d) => DAY_LABEL[d]).join(", ")}</td>
              <td>
                {p.start}-{p.end}
              </td>
              <td>{p.fellowsNeeded}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* placeholder for the form, we build the real one next */}
      {editing !== null && (
        <div>
          <p>{editing === "new" ? "New program" : `Editing ${editing.name}`}</p>
          <button onClick={() => setEditing(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
}
