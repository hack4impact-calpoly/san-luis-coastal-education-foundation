"use client"; // needed for useState, useRouter
import FormField from "@/components/login/FormField";
import { type SubmitEvent, useState } from "react";
import { useRouter } from "next/navigation"; // redirect upon successful login

export default function LoginForm() {
  const router = useRouter();
  const actionButtonStyles =
    "rounded-md border border-zinc-800 bg-zinc-800 px-4 py-2 text-white transition-colors duration-200 active:bg-transparent active:text-zinc-800"; // temp styles for log in buttons
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false); // used for form field validation below
  const emailInvalid = hasAttemptedSubmit && email.trim() === "";
  const passwordInvalid = hasAttemptedSubmit && password.trim() === "";
  const [feedbackMsg, setFeedbackMsg] = useState(""); // displayed upon invalid (empty) form field states, and for coming soon messages

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setFeedbackMsg("");
    setHasAttemptedSubmit(true);
    // Current form field validation based off emptiness
    if (email.trim() === "" || password.trim() === "") {
      setFeedbackMsg("Email and password are required.");
      return;
    }
    router.push("/home"); // valid login
  }

  return (
    // noValidate ensures we handle feedback messages (via feedBackMsg)
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <FormField
        label="Email"
        id="email"
        value={email}
        onValueChange={setEmail}
        type="email"
        isInvalid={emailInvalid}
      />
      <FormField
        label="Password"
        id="password"
        value={password}
        onValueChange={setPassword}
        type="password"
        isInvalid={passwordInvalid}
      />
      <button
        type="button"
        onClick={() => {
          setHasAttemptedSubmit(false); // ensures feedback messages do not appear accidentally
          setFeedbackMsg("Forgot password recovery is coming soon.");
        }}
        className="self-start underline"
      >
        Forogt password?
      </button>

      <div aria-live="polite" className="min-h-5">
        {/* Display feedback only when it has a value */}
        {feedbackMsg && (
          <p
            id="login-feedback"
            className={`rounded-lg px-3 py-2 text-sm leading-5 ${
              emailInvalid || passwordInvalid ? "bg-red-50 text-red-700" : "bg-teal-50"
            }`}
          >
            {feedbackMsg}
          </p>
        )}
      </div>

      <button type="submit" className={actionButtonStyles}>
        Sign In
      </button>

      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium text-slate-400 uppercase">or</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <button
        type="button"
        onClick={() => {
          setHasAttemptedSubmit(false);
          setFeedbackMsg("Microsoft sign-in is coming soon.");
        }}
        className={actionButtonStyles}
      >
        Sign in with Microsoft
      </button>
    </form>
  );
}
