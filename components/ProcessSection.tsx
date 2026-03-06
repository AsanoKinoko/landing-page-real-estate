import { PROCESS_STEPS } from "@/lib/constants";

export function ProcessSection() {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Quy trình đăng ký tư vấn</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-emerald-700">Bước {index + 1}</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}