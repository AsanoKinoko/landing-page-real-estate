import { PRICE_PLANS } from "@/lib/constants";

export function PricingSection() {
  return (
    <section id="bang-gia" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Bảng giá & chính sách bán hàng</h2>
      <p className="mt-3 text-slate-700">Liên hệ để nhận bảng giá chi tiết mới nhất theo từng giỏ hàng mở bán.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {PRICE_PLANS.map((plan) => (
          <article key={plan.product} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              {plan.badge}
            </div>
            <h3 className="text-lg font-semibold text-slate-900">{plan.product}</h3>
            <p className="mt-1 text-sm text-slate-700">Diện tích: {plan.area}</p>
            <p className="mt-3 text-2xl font-bold text-emerald-700">{plan.priceFrom}</p>
            <p className="mt-3 text-sm text-slate-700">{plan.policy}</p>
            <a
              href="#dang-ky"
              className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2"
            >
              Nhận bảng giá chi tiết
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}