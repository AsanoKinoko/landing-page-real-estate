import { LeadForm } from "@/components/LeadForm";

export function FinalCTASection() {
  return (
    <section id="dang-ky" className="bg-gradient-to-br from-emerald-50 via-white to-sky-50 py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Giữ suất ưu tiên đẹp trước đợt mở bán tiếp theo</h2>
          <p className="mt-3 text-slate-700">
            Số lượng căn đẹp giới hạn theo từng phân khu. Đăng ký ngay để nhận chính sách tốt nhất và lịch xem nhà mẫu phù hợp.
          </p>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}