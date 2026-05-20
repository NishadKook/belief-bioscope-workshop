"use client";

import { useEffect, useState } from "react";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function nextFridayMidnight(): Date {
  const now = new Date();
  const d = new Date(now);
  const day = d.getDay();
  let daysUntilFri = (5 - day + 7) % 7;
  if (daysUntilFri === 0) daysUntilFri = 7;
  d.setDate(d.getDate() + daysUntilFri);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function CountdownBar() {
  const [target] = useState<Date>(() => nextFridayMidnight());
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  let dd = 0,
    hh = 0,
    mm = 0,
    ss = 0;
  if (now) {
    const diff = Math.max(0, target.getTime() - now.getTime());
    dd = Math.floor(diff / (1000 * 60 * 60 * 24));
    hh = Math.floor((diff / (1000 * 60 * 60)) % 24);
    mm = Math.floor((diff / (1000 * 60)) % 60);
    ss = Math.floor((diff / 1000) % 60);
  }

  return (
    <div className="relative z-50 bg-foreground text-white">
      <div className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4 py-2 text-[12.5px] font-semibold md:px-6">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-green animate-pulse" />
          New cohort begins this Friday — only 12 seats this round
        </span>
        <span className="hidden h-3 w-px bg-white/20 sm:inline-block" />
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <span className="text-[10.5px] uppercase tracking-[0.18em] text-white/60">
            Closes in
          </span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 font-extrabold">
            {pad(dd)}d
          </span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 font-extrabold">
            {pad(hh)}h
          </span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 font-extrabold">
            {pad(mm)}m
          </span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 font-extrabold">
            {pad(ss)}s
          </span>
        </span>
      </div>
    </div>
  );
}
