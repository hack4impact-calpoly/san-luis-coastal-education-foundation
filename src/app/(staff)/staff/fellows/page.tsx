"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { fellows } from "@/data/sample";
import { getFellowAssignments, getWeeklyHours } from "@/data/helpers";

export default function FellowsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const filteredFellows = fellows.filter((fellow) => {
    const matchesSearch =
      fellow.name.toLowerCase().includes(search.toLowerCase()) ||
      fellow.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === "all" || fellow.status === status;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Fellows</h1>

      <div className="mb-4 flex gap-4">
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded border p-2"
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded border p-2">
          <option value="all">All Statuses</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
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
          {filteredFellows.length === 0 ? (
            <tr>
              <td colSpan={4} className="p-4 text-center">
                No fellows found.
              </td>
            </tr>
          ) : (
            filteredFellows.map((fellow) => (
              <tr
                key={fellow.id}
                onClick={() => router.push(`/staff/fellows/${fellow.id}`)}
                className="cursor-pointer border-b hover:bg-gray-50"
              >
                <td className="p-2">{fellow.name}</td>
                <td className="p-2">{fellow.email}</td>
                <td className="p-2">
                  {/* swap for StatusBadge component once merged */}
                  <span>{fellow.status}</span>
                </td>
                <td className="p-2">{getWeeklyHours(getFellowAssignments(fellow.id))}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
