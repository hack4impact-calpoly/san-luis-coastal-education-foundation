import { programs } from "@/data/sample";
import { DAY_LABEL } from "@/data/helpers";

export default function Page() {
  return (
    <div>
      <h1>Programs</h1>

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
          {programs.map((p) => (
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
    </div>
  );
}
