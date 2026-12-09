
import type { ReactNode } from "react";
import { House } from "lucide-react";

type AuthLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export default function AuthLayout({
  title,
  description,
  children,
}: AuthLayoutProps) {
  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-[#e8dfd0]">
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,#b1be91_0%,transparent_45%),radial-gradient(ellipse_at_85%_80%,#c6ad90_0%,transparent_45%),linear-gradient(135deg,#eee7da,#d8d1bd)]"
      />

      <div className="relative mx-auto grid min-h-dvh w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 py-4 lg:grid-cols-2 lg:gap-10 lg:px-10">
        {/* Brand introduction */}
        <div className="hidden px-6 lg:block">
          <div className="flex items-center gap-3 text-[#344e29]">
            <House size={29} strokeWidth={1.8} />

            <span className="text-2xl font-bold tracking-tight">
              LocalHost
            </span>
          </div>

          <h2 className="mt-7 max-w-lg text-4xl font-semibold leading-tight tracking-tight text-[#263b24]">
            Your space.
            <span className="block">
              Beautifully managed.
            </span>
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-6 text-[#655d50]">
            Everything your property needs, all in one place.
          </p>
        </div>

        {/* Compact glass card */}
        <section className="mx-auto w-full max-w-90 rounded-3xl border border-white/70 bg-white/45 px-5 py-5 shadow-[0_20px_65px_rgba(54,58,40,0.15)] backdrop-blur-2xl sm:px-6 sm:py-6">
          <div className="mb-4 text-center">
            <div className="flex items-center justify-center gap-2 text-[#344e29]">
              <House size={22} strokeWidth={1.8} />

              <span className="text-xl font-bold tracking-tight">
                LocalHost
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#263b24]">
              {title}
            </h1>

            <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-[#655d50]">
              {description}
            </p>
          </div>

          {children}
        </section>
      </div>
    </main>
  );
}
