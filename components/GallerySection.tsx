import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/constants";

export function GallerySection() {
  return (
    <section className="bg-sky-50 py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Thư viện hình ảnh</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {GALLERY_IMAGES.map((image) => (
            <figure key={image.src} className="overflow-hidden rounded-2xl border border-sky-100 bg-white">
              <Image
                src={image.src}
                alt={image.alt}
                width={1200}
                height={800}
                className="h-56 w-full object-cover"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}