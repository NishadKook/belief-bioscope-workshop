"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

export type JourneyDay = {
  day: number;
  label: string;
  title: string;
  body: string;
  quote?: string;
};

const days: JourneyDay[] = [
  {
    day: 1,
    label: "The Mirror",
    title: "See yourself clearly.",
    body: "Not who you should be — who you actually are.",
    quote: "I am not broken. I am patterned.",
  },
  {
    day: 2,
    label: "Your 3 Stories",
    title: "Identify the three you carry.",
    body: "See where they show up. See what they cost you.",
  },
  {
    day: 3,
    label: "Values Under Pressure",
    title: "What do you actually choose?",
    body: "Not what you say. What you do when it's hard.",
  },
  {
    day: 4,
    label: "Fear & Inhibition",
    title: "What do you avoid?",
    body: "And, gently, why.",
  },
  {
    day: 5,
    label: "Pain → Purpose",
    title: "What are you done tolerating?",
    body: "The honest answer is the doorway.",
  },
  {
    day: 6,
    label: "Identity Shift",
    title: "Conditioning vs. real self.",
    body: "You'll start to feel the difference.",
  },
  {
    day: 7,
    label: "Live with Ani",
    title: "We sit together.",
    body: "No teaching. No advice. Just space to see clearly.",
  },
];

/* -------------------------------------------------------------------------- */

export function HorizontalScrollSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const check = () => setIsMobile(mql.matches);
    check();
    mql.addEventListener("change", check);
    return () => mql.removeEventListener("change", check);
  }, []);

  return isMobile ? <MobileScroller /> : <PinnedDesktop />;
}

/* -------------------------------------------------------------------------- */
/* DESKTOP — pinned/sticky, vertical scroll drives horizontal card translation */
/* -------------------------------------------------------------------------- */

function PinnedDesktop() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollDistance, setScrollDistance] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const distance = track.scrollWidth - window.innerWidth;
      setScrollDistance(distance > 0 ? distance : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    const t1 = window.setTimeout(measure, 200);
    const t2 = window.setTimeout(measure, 800);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative border-t border-[#E5DED2] bg-[#F5F1EA]"
      style={{ height: `calc(100vh + ${scrollDistance}px)` }}
      aria-label="The 7-Day Belief Bioscope Journey"
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <Heading progress={scrollYProgress} />

        <div className="flex flex-1 items-center">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex items-center gap-7 pl-10 pr-10"
          >
            {days.slice(0, 6).map((d) => (
              <DayCard key={d.day} day={d} total={days.length} />
            ))}
            <ArrivalCard total={days.length} />
          </motion.div>
        </div>

        <Footnote progress={scrollYProgress} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* MOBILE — native horizontal scroll with snap                                */
/* -------------------------------------------------------------------------- */

function MobileScroller() {
  return (
    <section className="border-t border-[#E5DED2] bg-[#F5F1EA] py-12">
      <div className="px-5">
        <p className="text-[10px] uppercase tracking-[0.4em] text-[#7A8B7B]">
          The 7-Day Journey
        </p>
        <h2 className="mt-3 font-serif font-light text-3xl leading-[1.05] text-[#2D2A26]">
          Seven days. <em className="text-[#7A8B7B]">Seven still moments.</em>
        </h2>
      </div>
      <div className="mt-8 overflow-x-auto snap-x snap-mandatory pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-5 px-5">
          {days.slice(0, 6).map((d) => (
            <DayCard key={d.day} day={d} total={days.length} />
          ))}
          <ArrivalCard total={days.length} />
        </div>
      </div>
      <div className="mt-2 px-5 text-[10px] uppercase tracking-[0.25em] text-[#A8A096]">
        Swipe →
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* CARDS — every card uses the SAME width and height (viewport-relative)      */
/* -------------------------------------------------------------------------- */

const CARD_DIMS =
  "w-[85vw] h-[72vh] sm:w-[60vw] md:w-[48vw] md:h-[74vh] lg:w-[40vw] xl:w-[34vw] max-h-[44rem]";

function DayCard({ day, total }: { day: JourneyDay; total: number }) {
  return (
    <article className={`${CARD_DIMS} shrink-0 snap-start`}>
      <div className="flex h-full w-full flex-col rounded-3xl border border-[#E5DED2] bg-[#FFFEFA] p-8 shadow-[0_2px_30px_-12px_rgba(45,42,38,0.18)] md:p-12">
        {/* Top row: index + count */}
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-[#A8A096]">
          <span>
            {String(day.day).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <span>{day.label}</span>
        </div>

        {/* Big numeral */}
        <div className="mt-8 md:mt-12">
          <span className="font-serif font-light leading-none text-[#7A8B7B]/90 text-[6rem] md:text-[10rem]">
            {String(day.day).padStart(2, "0")}
          </span>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom-anchored content block */}
        <div>
          <h3 className="font-serif font-light text-3xl leading-[1.05] text-[#2D2A26] md:text-[3.25rem]">
            {day.title}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#6B6259] md:text-lg">
            {day.body}
          </p>
          {day.quote && (
            <p className="mt-6 max-w-md border-l-2 border-[#C2CCC2] pl-4 font-serif text-base italic leading-snug text-[#2D2A26] md:text-lg">
              “{day.quote}”
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function ArrivalCard({ total }: { total: number }) {
  return (
    <article className={`${CARD_DIMS} shrink-0 snap-start pr-2`}>
      <div className="flex h-full w-full flex-col rounded-3xl border border-[#D8D9CB] bg-gradient-to-br from-[#EDE6D7] via-[#E2DED1] to-[#C2CCC2] p-8 md:p-12">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-[#7A8B7B]">
          <span>
            {String(total).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <span>Live with Ani</span>
        </div>

        <div className="mt-8 md:mt-12">
          <span className="font-serif font-light leading-none text-[#7A8B7B]/90 text-[6rem] md:text-[10rem]">
            07
          </span>
        </div>

        <div className="flex-1" />

        <div>
          <h3 className="font-serif font-light text-3xl leading-[1.05] text-[#2D2A26] md:text-[3.25rem]">
            We sit together.
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#6B6259] md:text-lg">
            No teaching. No advice. Just space to see clearly.
          </p>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* HEADING + FOOTNOTE                                                         */
/* -------------------------------------------------------------------------- */

function Heading({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="flex shrink-0 items-end justify-between px-10 pt-12 pb-4">
      <div className="max-w-2xl">
        <p className="text-[10px] uppercase tracking-[0.4em] text-[#7A8B7B]">
          The 7-Day Journey
        </p>
        <h2 className="mt-3 font-serif font-light text-3xl text-[#2D2A26] tracking-tight leading-[1.05] md:text-5xl">
          Seven days.{" "}
          <em className="text-[#7A8B7B]">Seven still moments.</em>
        </h2>
        <p className="mt-3 max-w-md text-sm text-[#6B6259] md:text-base">
          Scroll vertically — the days move past you, one at a time.
        </p>
      </div>
      <DayCounter progress={progress} total={days.length} />
    </div>
  );
}

function DayCounter({
  progress,
  total,
}: {
  progress: MotionValue<number>;
  total: number;
}) {
  const num = useTransform(progress, (v) => {
    const n = Math.min(total, Math.max(1, Math.ceil(v * total) || 1));
    return String(n).padStart(2, "0");
  });
  return (
    <div className="hidden text-right md:block">
      <p className="text-[10px] uppercase tracking-[0.4em] text-[#A8A096]">
        Now reading
      </p>
      <div className="mt-2 flex items-baseline justify-end gap-1 font-serif font-light text-[#2D2A26]">
        <motion.span className="text-3xl">{num}</motion.span>
        <span className="text-base text-[#A8A096]">
          / {String(total).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

function Footnote({ progress }: { progress: MotionValue<number> }) {
  const width = useTransform(progress, [0, 1], ["0%", "100%"]);
  return (
    <div className="shrink-0 px-10 pb-6">
      <div className="h-px w-full bg-[#D8D2C5]">
        <motion.div
          style={{ width }}
          className="h-px bg-gradient-to-r from-[#7A8B7B] to-[#2D2A26]"
        />
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-[#A8A096]">
        <span>Keep scrolling</span>
        <span className="hidden md:block">Belief Bioscope™ · Led by Ani</span>
      </div>
    </div>
  );
}
