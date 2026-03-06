"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">FAQ - Câu hỏi thường gặp</h2>
        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <article key={item.question} className="rounded-xl border border-slate-200 bg-slate-50">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left text-sm font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  >
                    {item.question}
                    <span className="text-emerald-700">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen ? (
                  <div id={`faq-panel-${index}`} className="px-4 pb-4 text-sm leading-6 text-slate-700">
                    {item.answer}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>

        <a
          href="#dang-ky"
          className="mt-6 inline-flex rounded-full border border-emerald-300 px-5 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          Cần tư vấn thêm? Đăng ký ngay
        </a>
      </div>
    </section>
  );
}