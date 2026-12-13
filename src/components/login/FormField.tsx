export default function FormField({
  label,
  id,
  value,
  onValueChange,
  type,
  isInvalid,
}: {
  label: string;
  id: string;
  value: string;
  onValueChange: (value: string) => void;
  type: "email" | "password";
  isInvalid: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        type={type}
        autoComplete={type === "email" ? "email" : "current-password"}
        aria-invalid={isInvalid}
        aria-describedby={isInvalid ? "login-feedback" : undefined} // conditonally applied as this also describes temporary coming soon msgs.
        className={`h-11 w-full rounded-lg border bg-white px-4 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus-visible:ring-3 focus-visible:ring-offset-1 ${
          isInvalid
            ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-100"
            : "border-slate-300 hover:border-slate-400 focus-visible:ring-teal-100"
        }`}
      />
    </div>
  );
}
