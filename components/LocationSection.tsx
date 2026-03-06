import { LOCATION_BENEFITS } from "@/lib/constants";

export function LocationSection() {
  return (
    <section id="vi-tri" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Vị trí dự án & lợi thế kết nối</h2>
        <p className="mt-3 max-w-3xl text-slate-700">
          Từ Emerald Sky Residence, cư dân dễ dàng kết nối các trung tâm làm việc, giáo dục,
          y tế và thương mại trong thời gian ngắn, đồng thời đón đầu hạ tầng khu Đông.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Khoảng cách đến các điểm trọng yếu</h3>
          <ul className="mt-4 space-y-3">
            {LOCATION_BENEFITS.map((item) => (
              <li
                key={item.place}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <span className="text-sm text-slate-700">{item.place}</span>
                <strong className="text-sm text-emerald-700">{item.distance}</strong>
              </li>
            ))}
          </ul>
          <a
            href="#dang-ky"
            className="mt-5 inline-flex rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Đặt lịch xem nhà mẫu
          </a>
        </article>

        <article className="rounded-2xl border border-dashed border-sky-300 bg-sky-50 p-6">
          <h3 className="text-lg font-semibold text-slate-900">Map / Minh họa vị trí</h3>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Có thể thay bằng bản đồ tương tác Google Maps hoặc hình quy hoạch khu vực để tăng độ tin cậy.
          </p>
          <div
            className="mt-4 flex min-h-64 items-center justify-center rounded-xl border border-sky-200 bg-white text-sm text-slate-500"
            aria-label="Map placeholder for project location"
          >
            Project Location Visual Placeholder
          </div>
        </article>
      </div>
    </section>
  );
}