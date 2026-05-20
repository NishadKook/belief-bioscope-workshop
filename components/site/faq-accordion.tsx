"use client";

import { useState } from "react";

export type FaqItem = { q: string; a: string };

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="grid gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className="rounded-xl border border-border bg-[#fbfcfe] shadow-[0_8px_22px_rgba(0,0,0,0.04)]"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
              aria-expanded={isOpen}
            >
              <span className="text-[14.5px] font-extrabold leading-snug text-foreground md:text-[15.5px]">
                <span className="text-green">Q:</span> {item.q}
              </span>
              <span
                className={`grid h-7 w-7 flex-none place-items-center rounded-full bg-foreground text-white transition-transform ${
                  isOpen ? "rotate-45" : "rotate-0"
                }`}
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <div
              className={`grid overflow-hidden px-5 transition-[grid-template-rows] duration-300 md:px-6 ${
                isOpen ? "grid-rows-[1fr] pb-4 md:pb-5" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="text-[14.5px] leading-relaxed text-[#334155]">
                  <span className="font-bold text-foreground">A:</span>{" "}
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
