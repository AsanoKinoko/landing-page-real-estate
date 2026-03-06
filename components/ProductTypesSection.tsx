import { PRODUCT_TYPES } from "@/lib/constants";

export function ProductTypesSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Mặt bằng & loại hình sản phẩm</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {PRODUCT_TYPES.map((item) => (
          <article key={item.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
            <p className="mt-2 text-sm text-slate-700">Diện tích: {item.area}</p>
            <p className="mt-1 text-sm text-slate-700">Phù hợp: {item.suitableFor}</p>
          </article>
        ))}
      </div>
    </section>
  );
}