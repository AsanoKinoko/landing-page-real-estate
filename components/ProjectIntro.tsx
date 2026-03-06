import { PROJECT_NAME } from "@/lib/constants";

export function ProjectIntro() {
  return (
    <section id="tong-quan" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Giới thiệu dự án</h2>
          <p className="mt-4 leading-7 text-slate-700">
            {PROJECT_NAME} là tổ hợp căn hộ cao cấp định vị chuẩn sống mới tại TP. Thủ Đức,
            kết hợp hài hòa giữa không gian xanh, tiện ích tiêu chuẩn quốc tế và khả năng
            kết nối vượt trội đến các trung tâm kinh tế trọng điểm.
          </p>
        </div>
        <div className="space-y-3">
          <InfoLine label="Quy mô" value="3.2 ha - 4 tòa tháp cao 32 tầng" />
          <InfoLine label="Phát triển bởi" value="Skyland Development" />
          <InfoLine label="Tổng sản phẩm" value="1,280 căn hộ & Sky Villa giới hạn" />
          <InfoLine label="Dự kiến bàn giao" value="Quý IV/2028" />
        </div>
      </div>
    </section>
  );
}

function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
      <span className="text-sm font-semibold text-slate-600">{label}</span>
      <span className="text-right text-sm text-slate-800">{value}</span>
    </div>
  );
}