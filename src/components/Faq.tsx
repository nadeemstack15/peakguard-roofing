"use client";

import { useState } from "react";
import type { ServiceFaq } from "@/data/services";

/** Accessible FAQ accordion. One open item at a time. */
export function Faq({
  faqs,
  idPrefix = "faq",
}: {
  faqs: ServiceFaq[];
  idPrefix?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {faqs.map((faq, i) => {
        const open = openIndex === i;
        const buttonId = `${idPrefix}-button-${i}`;
        const panelId = `${idPrefix}-panel-${i}`;
        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-navy transition hover:text-orange"
              >
                {faq.question}
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-lg font-bold transition ${
                    open ? "rotate-45 bg-orange text-white" : "bg-mist text-navy"
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
              className="px-5 pb-5 text-[0.95rem] leading-relaxed text-slate-600"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
