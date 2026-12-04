"use client";

import { getFellowAssignments, getProgram, getWeeklyHours } from "@/data/helpers";
import { MOCK_FELLOW_ID } from "@/data/sample";
import { Assignment, Program } from "@/types/models";

const fellowAssignments = getFellowAssignments(MOCK_FELLOW_ID);
const totalHours = getWeeklyHours(MOCK_FELLOW_ID);

function loadPrograms(assignments: Assignment[]): Program[] {
  const programs: Program[] = [];
  assignments.forEach((assignment) => {
    const program = getProgram(assignment.programId);
    if (program) {
      programs.push(program);
    }
  });
  return programs;
}

export default function FellowSchedule() {
  return (
    <div>
      <p>{totalHours}</p>
      <ul>
        {loadPrograms(fellowAssignments).map((program) => (
          <li key={program.id}>{program.name}</li>
        ))}
      </ul>
    </div>
  );
}
