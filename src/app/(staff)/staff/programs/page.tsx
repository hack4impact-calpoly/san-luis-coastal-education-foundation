"use client"; // we're using state now, so this must be a client component

import { useState } from "react";
import { programs } from "@/data/sample";
import { DAY_LABEL } from "@/data/helpers";
import type { Program } from "@/types/models";
import ProgramForm from "@/components/ProgramForm";

export default function Page() {
  //list starts with sample data, saving (callign setlist) whenever we save
  const [list, setList] = useState<Program[]>(programs);

  // which form is open?:
  // Program -> edit form for the program
  // "new" -> empty form
  // null -> no form
  const [editing, setEditing] = useState<Program | "new" | null>(null);
  // Save: add a new program, or replace the edited one, then close the form

  const handleSave = (saved: Program) => {
    const isNew = editing === "new";
    // "prev" is the latest list, so back-to-back updates can't overwrite each other
    setList((prev) => (isNew ? [...prev, saved] : prev.map((p) => (p.id === saved.id ? saved : p))));
    setEditing(null);
  };

  // Delete: ask first, then remove the program from the list
  const handleDelete = (p: Program) => {
    if (window.confirm(`Delete ${p.name} at ${p.school}?`)) {
      setList((prev) => prev.filter((x) => x.id !== p.id));
    }
  };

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
            <th></th>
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
              <td>
                <button onClick={() => setEditing(p)}>Edit</button>
                <button onClick={() => handleDelete(p)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* program form */}
      {editing !== null && (
        <ProgramForm
          key={editing === "new" ? "new" : editing.id}
          program={editing === "new" ? null : editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}
    </div>
  );
}
