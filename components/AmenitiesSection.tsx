import { AMENITIES } from "@/lib/constants";

export function AmenitiesSection() {
  return (
    <section id="tien-ich" className="bg-white py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Tiện ích nội khu & ngoại khu</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <AmenityCard title="Tiện ích nội khu" items={AMENITIES.internal} />
          <AmenityCard title="Tiện ích ngoại khu" items={AMENITIES.external} />
        </div>
      </div>
    </section>
  );
}

function AmenityCard({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="text-sm leading-6 text-slate-700">
            • {item}
          </li>
        ))}
      </ul>
    </article>
  );
}