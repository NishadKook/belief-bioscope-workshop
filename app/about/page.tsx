import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { CountdownBar } from "@/components/site/countdown-bar";
import { StickyCta } from "@/components/site/sticky-cta";
import { TAGMANGO_URL, BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: `About Aniruddha Majumdar — ${BRAND.name}`,
  description: `Meet Aniruddha Majumdar — ICF Credentialed coach, founder of ${BRAND.parent}, and the mind behind ${BRAND.name}.`,
};

const ArrowSvg = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 12h14M13 5l7 7-7 7"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TickSvg = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 12.5l2 2.2L16.5 9" />
  </svg>
);

const PRINCIPLES = [
  {
    title: "No advice.",
    body: "Because advice goes unheard and unprocessed by the human mind. What sticks is what you discover yourself.",
  },
  {
    title: "Experiential, not theoretical.",
    body: "We don't talk at frameworks. We use NLP-based prompts and reflection tools that let you feel insight, not just understand it.",
  },
  {
    title: "Patterns, not problems.",
    body: "We don't fix you. We help you see the patterns you're already running — so you can choose differently, on your own terms.",
  },
];

const WHO = [
  "Executives and founders managing chronic stress",
  "Leaders quietly navigating burnout",
  "High performers carrying imposter syndrome",
  "Professionals stuck in perfectionism",
  "Conflict-avoidant leaders feeling isolated",
  "Campus-to-corporate transitioners",
];

export default function AboutPage() {
  return (
    <main className="overflow-x-clip pb-[96px]">
      <CountdownBar />
      <Nav />

      {/* Hero */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="text-center">
            <span className="pill">Meet the founder</span>
            <h1 className="h-display mx-auto mt-3 max-w-[920px] text-[28px] sm:text-[34px] md:text-[44px] lg:text-[52px]">
              Who Is <span className="hl">Ani</span>{" "}
              And Why Should You Care?
            </h1>
            <p className="mx-auto mt-3 max-w-[760px] text-[14.5px] text-muted md:text-[16.5px]">
              Founder of {BRAND.parent}. The mind behind the{" "}
              <b className="font-extrabold text-foreground">Zero Advice</b>{" "}
              approach. Two decades inside the corporate world — now coaching
              leaders to see themselves clearly.
            </p>
          </div>

          <div className="mt-7 grid items-stretch gap-7 lg:grid-cols-[480px_1fr] lg:gap-10">
            <figure className="flex flex-col">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border shadow-[0_12px_28px_rgba(0,0,0,0.08)]">
                <Image
                  src="/ani-cutout.png"
                  alt="Aniruddha Majumdar — Founder, Eliza Coaching"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-3 rounded-xl bg-green px-4 py-3 text-center text-white shadow-[0_10px_24px_rgba(0,0,0,0.08)]">
                <span className="block text-[18px] font-black tracking-[0.06em] md:text-[22px]">
                  ANIRUDDHA MAJUMDAR
                </span>
                <span className="mt-0.5 block text-[12px] opacity-95 md:text-[13.5px]">
                  Founder, {BRAND.parent} · ICF Credentialed Coach (20+ yrs)
                </span>
              </div>
            </figure>

            <div className="text-[15px] leading-[1.7] text-foreground md:text-[16.5px]">
              <p className="text-[13px] font-extrabold uppercase tracking-[0.22em] text-green">
                The story
              </p>
              <h2 className="mt-2 text-[22px] font-black leading-tight text-foreground md:text-[28px]">
                From inside the room — to{" "}
                <span className="hl">outside the noise.</span>
              </h2>
              <p className="mt-4">
                For two decades, Ani worked inside large organisations —
                leading teams, navigating boardrooms, watching senior leaders
                quietly carry pressure they never let anyone see.
              </p>
              <p className="mt-3">
                The pattern was always the same. Brilliant people, capable
                people, doing well on the outside — and yet feeling unclear,
                tired, and stuck on the inside. They didn&apos;t lack
                frameworks. They didn&apos;t lack motivation. They lacked{" "}
                <b className="font-extrabold">clarity about themselves.</b>
              </p>
              <p className="mt-3">
                That observation became a calling. Ani trained as a coach with
                the International Coaching Federation, built a methodology
                grounded in NLP and experiential reflection, and founded{" "}
                <b className="font-extrabold">{BRAND.parent}</b> — a home for
                what he calls the{" "}
                <span className="hl">Zero Advice approach</span>.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <CredCard top="20+ yrs" bottom="Inside corporate" />
                <CredCard top="500+" bottom="Leaders coached" />
                <CredCard top="ICF" bottom="Credentialed coach" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Big quote band */}
      <section className="section border-t border-[#e5f0d2] bg-[#dff4bf]">
        <div className="wrap">
          <p className="mx-auto max-w-3xl text-center text-[18px] font-extrabold leading-snug text-foreground md:text-[26px]">
            &ldquo;We believe that{" "}
            <span className="hl">advice often goes unheard</span> and
            unprocessed by the human mind. So we stopped giving it. We hold the
            mirror — and let you do the work that actually moves you.&rdquo;
          </p>
          <p className="mt-4 text-center text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#445063]">
            — Ani · Founder, {BRAND.parent}
          </p>
        </div>
      </section>

      {/* The approach */}
      <section className="section border-t border-border bg-white">
        <div className="wrap">
          <h2 className="h-display text-center text-[22px] md:text-[30px]">
            Zero Advice. <span className="hl">All clarity.</span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-[14.5px] text-muted md:text-[16px]">
            Most coaching tells you what to do. Ani&apos;s coaching helps you
            see what you already know.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <article key={p.title} className="day-card">
                <span className="day-pill">Principle</span>
                <h3 className="text-[18px] font-extrabold leading-snug text-foreground md:text-[19px]">
                  {p.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-muted">
                  {p.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission band — dark */}
      <section className="section border-t border-border bg-foreground text-white">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center">
            <span className="pill pill--green-solid">Our mission</span>
            <h2 className="mt-4 text-[26px] font-black leading-[1.1] tracking-tight md:text-[44px]">
              Help <span className="text-green">1MM leaders</span> create{" "}
              <span className="text-green">$1MM</span> of integrated impact —
              by 2036.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[14.5px] text-white/85 md:text-[16px]">
              One million leaders. Each creating one million dollars of
              integrated impact — financial, organizational, and human. Not by
              adding more frameworks to their lives, but by removing the
              confusion that stops them from acting on what they already know.
            </p>
            <p className="mt-4 text-[13px] font-extrabold text-green">
              {BRAND.name}
              {BRAND.trademark} is the first step.
            </p>
          </div>
        </div>
      </section>

      {/* Who Ani works with */}
      <section className="section border-t border-[#e5f0d2] bg-[#dff4bf]">
        <div className="wrap">
          <h2 className="h-display text-center text-[22px] md:text-[30px]">
            Who Ani <span className="hl">Works With</span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-[14.5px] text-muted md:text-[16px]">
            Senior leaders carrying invisible pressure under composed
            exteriors. The ones who already have the capability — and want the
            clarity.
          </p>

          <div className="mx-auto mt-6 grid max-w-[920px] gap-3 md:grid-cols-2">
            {WHO.map((w) => (
              <div key={w} className="why-card">
                <span className="tick">
                  <TickSvg />
                </span>
                <p className="text-[14px] leading-relaxed text-foreground">
                  {w}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section border-t border-border bg-white">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-2xl border-2 border-foreground bg-foreground px-6 py-10 text-white md:px-10 md:py-14">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-green/25 blur-3xl"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-red/30 blur-3xl"
            />
            <div className="relative mx-auto max-w-3xl text-center">
              <span className="pill pill--green-solid">Begin</span>
              <h2 className="mt-4 text-[26px] font-black leading-[1.1] tracking-tight md:text-[40px]">
                Ready to see clearly?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[14.5px] text-white/85 md:text-[16px]">
                {BRAND.name}
                {BRAND.trademark} is a 7-day way to start. ₹6,999 — one-time.
                Day-3 clarity guarantee.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={TAGMANGO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta"
                >
                  Begin My {BRAND.name}
                  <ArrowSvg />
                </a>
                <Link
                  href="/"
                  className="text-[14px] font-extrabold text-white/85 underline-offset-4 hover:underline"
                >
                  ← Back to home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCta />
    </main>
  );
}

function CredCard({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div className="rounded-xl border border-border-green bg-[#f4ffe6] px-3 py-3 text-center">
      <span className="block text-[18px] font-black text-green">{top}</span>
      <span className="mt-0.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-foreground/70">
        {bottom}
      </span>
    </div>
  );
}
