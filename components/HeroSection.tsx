import { TRUST_POINTS } from "@/lib/constants";
import { LeadForm } from "@/components/LeadForm";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50 py-14 sm:py-20">
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-sky-200/50 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div className="space-y-6">
          <p className="inline-flex rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800">
            Premium Residence in Thu Duc City
          </p>

          <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Live Elevated in the New Urban Core with Strong Long-Term Value.
          </h1>

          <p className="max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
            Emerald Sky Residence delivers a premium lifestyle, strategic connectivity,
            and transparent legal framework—designed for both end-users and smart
            investors in Ho Chi Minh City.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#dang-ky"
              className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              Nhận bảng giá
            </a>
            <a
              href="#vi-tri"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-400 hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              Xem vị trí
            </a>
          </div>

          <ul className="grid gap-2 pt-2 sm:grid-cols-3" aria-label="Trust points">
            {TRUST_POINTS.map((point) => (
              <li
                key={point}
                className="rounded-xl border border-white bg-white/85 px-4 py-3 text-sm text-slate-700 shadow-sm"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-xl sm:p-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Priority Consultation
          </p>
          <LeadForm compact />
        </div>
      </div>
    </section>
  );
}