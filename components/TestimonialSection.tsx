import { TESTIMONIALS } from "@/lib/constants";

export function TestimonialSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Khách hàng & đối tác nói gì</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {TESTIMONIALS.map((item) => (
          <figure key={item.author} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <blockquote className="text-sm leading-7 text-slate-700">“{item.quote}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-slate-900">{item.author}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
        Đối tác tài chính: Vietcombank, Techcombank, MB Bank. Chứng nhận chất lượng xây dựng theo tiêu chuẩn quốc tế.
      </div>
    </section>
  );
}