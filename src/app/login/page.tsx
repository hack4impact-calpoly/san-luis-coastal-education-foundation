import BrandHeader from "@/components/login/BrandHeader";
import LoginForm from "@/components/login/LoginForm";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#fbfcfa] font-sans text-slate-950">
      <BrandHeader />
      <main className="mx-auto flex w-full max-w-md flex-col px-6 pb-10 pt-8 sm:pt-10">
        <section aria-labelledby="login-heading">
          <div className="mb-6 text-center">
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] uppercase">SLCEF portal</p>
            <h1 id="login-heading" className="text-3xl font-semibold sm:text-4xl">
              Sign in
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">Use your SLCEF account to access your dashboard.</p>
          </div>

          <LoginForm />
        </section>

        {/* Demo section per #8 acceptance criteria 3*/}
        <section aria-labelledby="demo-heading" className="mt-8 border-t border-slate-200 pt-5">
          <div className="text-center">
            <h2 id="demo-heading">Demo Buttons:</h2>
          </div>
          <div className="flex items-center justify-between pt-5">
            <Link href="/home">Continue as Fellow</Link>
            <Link href="/staff">Continue as Staff</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
