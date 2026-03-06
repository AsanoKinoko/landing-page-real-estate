import { USP_ITEMS } from "@/lib/constants";

export function USPSection() {
  return (
    <section className="bg-slate-950 py-16 text-white">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold sm:text-3xl">Điểm nổi bật khác biệt</h2>
        <p className="mt-3 max-w-2xl text-slate-300">
          Tối ưu đồng thời 3 giá trị cốt lõi: vị trí, trải nghiệm sống và tiềm năng tăng trưởng tài sản.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {USP_ITEMS.map((item) => (
            <article key={item.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}