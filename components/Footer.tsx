export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} Emerald Sky Residence. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          <a href="tel:+84912345678" className="hover:text-emerald-700">
            Hotline: 0912 345 678
          </a>
          <a href="mailto:sales@emeraldsky-residence.vn" className="hover:text-emerald-700">
            sales@emeraldsky-residence.vn
          </a>
          <a href="https://zalo.me/84912345678" className="hover:text-emerald-700" target="_blank" rel="noreferrer noopener">
            Zalo tư vấn
          </a>
        </div>
      </div>
    </footer>
  );
}