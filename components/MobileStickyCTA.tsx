export function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-emerald-200 bg-white/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
        <a
          href="tel:+84912345678"
          className="rounded-lg border border-emerald-300 px-3 py-2 text-center text-sm font-semibold text-emerald-800"
        >
          Gọi ngay
        </a>
        <a
          href="#dang-ky"
          className="rounded-lg bg-emerald-600 px-3 py-2 text-center text-sm font-semibold text-white"
        >
          Nhận bảng giá
        </a>
      </div>
    </div>
  );
}