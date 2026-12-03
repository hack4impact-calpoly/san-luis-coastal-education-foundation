import { MOCK_FELLOW_ID } from "@/data/sample";
import { getFellow } from "@/data/helpers";

export default function Page() {
  const fellow = getFellow(MOCK_FELLOW_ID);

  if (!fellow) {
    return <p>Fellow not found.</p>;
  }

  return (
    <div>
      <h1>Welcome, {fellow.name}!</h1>
      <p>Here is an overview of your fellowship progress.</p>
    </div>
  );
}
