import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { CountdownBar } from "@/components/site/countdown-bar";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { StickyCta } from "@/components/site/sticky-cta";
import { TAGMANGO_URL, BRAND } from "@/lib/constants";

export default function Home() {
  return (
    <main className="overflow-x-clip pb-[96px]">
      <CountdownBar />
      <Nav />
      <Hero />
      <Manifesto />
      <SevenDays />
      <WhoThisIsFor />
      <WhatYouGet />
      <BeforeAfter />
      <AboutAni />
      <Pricing />
      <Guarantee />
      <Testimonials />
      <Faq />
      <FinalCta />
      <Footer />
      <StickyCta />
    </main>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                                   ICONS                                    */
/* ────────────────────────────────────────────────────────────────────────── */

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

const CrossSvg = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 7l10 10M17 7L7 17" />
  </svg>
);

/* Reference YouTube icon */
const YouTubeSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.6 4.6 12 4.6 12 4.6s-5.6 0-7.5.5A3 3 0 0 0 2.4 7.2 31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8Z"
      fill="#ef4444"
    />
    <path d="M10.2 15.2V8.8L15.8 12l-5.6 3.2Z" fill="#ffffff" />
  </svg>
);

/* Reference Instagram icon */
const InstagramSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="igG" x1="0" y1="24" x2="24" y2="0">
        <stop offset="0" stopColor="#f59e0b" />
        <stop offset="0.45" stopColor="#ef4444" />
        <stop offset="1" stopColor="#a855f7" />
      </linearGradient>
    </defs>
    <rect x="5" y="5" width="14" height="14" rx="4" fill="url(#igG)" />
    <circle cx="12" cy="12" r="3.4" stroke="#fff" strokeWidth="1.8" />
    <circle cx="16.5" cy="7.7" r="1.1" fill="#fff" />
  </svg>
);

/* ────────────────────────────────────────────────────────────────────────── */
/*                                   HERO                                     */
/* ────────────────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="section bg-white">
      <div className="wrap text-center">
        <span className="pill">
          For working professionals & leaders
        </span>

        <h1 className="h-display mx-auto mt-3 max-w-[920px] text-[28px] sm:text-[34px] md:text-[44px] lg:text-[54px]">
          Watch your own thinking <span className="hl-up">clearly</span>
          <br className="hidden md:block" /> in 7 quiet days.
        </h1>

        <p className="mx-auto mt-3 max-w-[820px] text-[14.5px] text-muted md:text-[16.5px]">
          A 7-day{" "}
          <b className="font-extrabold text-foreground">
            Belief Bioscope™ workshop
          </b>{" "}
          with{" "}
          <span className="font-extrabold text-foreground">Ani</span> — an ICF
          Credentialed coach with 20+ years inside the corporate world. No
          lectures. No motivation. No advice. Just structured reflection that
          turns clarity into your next move.
        </p>

        {/* Audience callout (reference's audience-top) */}
        <div className="mx-auto mt-5 max-w-[980px] rounded-[18px] border border-border-green bg-white p-4 shadow-[0_14px_34px_rgba(0,0,0,0.07)]">
          <div className="text-center">
            <span className="pill pill--red">
              Designed for these 3 professionals
            </span>
          </div>
          <h2 className="mx-auto mt-3 max-w-[820px] text-center text-[15px] font-extrabold leading-tight text-foreground md:text-[20px]">
            For high-functioning people who already have it together — and
            still want{" "}
            <span className="hl">internal clarity</span>, not external advice.
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <AudienceCard
              title="Senior Professionals"
              body="Directors, VPs, founders carrying invisible pressure under composed exteriors."
            />
            <AudienceCard
              title="Coaches & Therapists"
              body="Practitioners who hold space for others — and want a mirror of their own."
            />
            <AudienceCard
              title="Founders & Operators"
              body="Builders deciding daily what's worth their next 90 days, and what isn't."
            />
          </div>
        </div>

        {/* Hero grid: poster + details card */}
        <div className="mt-8 grid gap-6 text-left lg:grid-cols-[520px_1fr] lg:items-start">
          <HeroPoster />
          <HeroDetails />
        </div>
      </div>
    </section>
  );
}

function AudienceCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="audience-card text-center sm:text-center">
      <b className="block text-[14.5px] font-extrabold leading-snug text-foreground">
        {title}
      </b>
      <span className="mt-1 block text-[12.5px] leading-snug text-[#445063]">
        {body}
      </span>
    </div>
  );
}

function HeroPoster() {
  return (
    <figure className="poster relative overflow-visible">
      <div className="float-ico ico-yt" title="YouTube">
        <YouTubeSvg />
      </div>
      <div className="float-ico ico-ig" title="Instagram">
        <InstagramSvg />
      </div>

      <div className="img-wrap">
        <div className="relative aspect-[4/5] w-full bg-[#0e1530]">
          <Image
            src="/ani.jpg"
            alt="Ani — Aniruddha Majumdar, ICF Credentialed coach"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
            <p className="text-[18px] font-extrabold leading-tight text-white md:text-[20px]">
              Hosted live by Ani
            </p>
            <p className="text-[12px] text-white/80">
              Aniruddha Majumdar · Founder, Eliza Coaching & Consultancy
            </p>
          </div>
        </div>
      </div>
    </figure>
  );
}

function HeroDetails() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="card">
        <h3 className="card-h3">
          Workshop Details <span className="bar" aria-hidden />
        </h3>
        <div className="kv-grid">
          <KvItem
            icon={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M7 2v3M17 2v3M3.5 9h17M4 6h16a1 1 0 0 1 1 1v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1Z"
                  stroke="#0b122a"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            }
            label="Next cohort"
            value="Begins this Friday"
          />
          <KvItem
            icon={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M12 7v5l3 2"
                  stroke="#0b122a"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="9" stroke="#0b122a" strokeWidth="1.6" />
              </svg>
            }
            label="Daily time"
            value="20–30 min · self-paced"
          />
          <KvItem
            icon={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M4 7h16M4 12h16M4 17h10"
                  stroke="#0b122a"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <rect
                  x="3"
                  y="4"
                  width="18"
                  height="16"
                  rx="3"
                  stroke="#0b122a"
                  strokeWidth="1.6"
                />
              </svg>
            }
            label="Duration"
            value="7 days + 2× 1:1"
          />
          <KvItem
            icon={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18Zm0 0c-2.5 2.2-4 5.4-4 9s1.5 6.8 4 9m0-18c2.5 2.2 4 5.4 4 9s-1.5 6.8-4 9M3 12h18"
                  stroke="#0b122a"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            }
            label="Language"
            value="English"
          />
        </div>
        <p className="mt-3 px-0.5 text-[13px] text-[#647084]">
          Trusted by 500+ leaders across India and the US.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <a
          href={TAGMANGO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta w-full"
        >
          Begin My Belief Bioscope · ₹6,999
          <ArrowSvg />
        </a>
        <p className="px-1 text-[12.5px] text-[#6b7280]">
          One-time payment · Day-3 clarity guarantee · Includes 2 private 1:1
          sessions.
        </p>
      </div>
    </div>
  );
}

function KvItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="kv-item">
      <span className="ico">{icon}</span>
      <div>
        <div className="ttl">{label}</div>
        <div className="val">{value}</div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                              MANIFESTO STRIP                               */
/* ────────────────────────────────────────────────────────────────────────── */

function Manifesto() {
  const phrases = [
    "Advice goes unheard.",
    "What sticks is what you discover yourself.",
    "We don't fix you — we help you see your patterns.",
    "Most leaders don't lack capability. They lack clarity about themselves.",
    "Reflection is the active ingredient. Not motivation.",
    "Two decades inside corporate taught me — clarity, not advice, unlocks people.",
  ];
  return (
    <section
      className="relative w-screen border-y border-[#e5f0d2] bg-[#dff4bf] py-5 md:py-7"
      aria-label="Zero Advice manifesto"
    >
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-12 whitespace-nowrap text-[15px] font-extrabold text-foreground md:gap-16 md:text-[18px]">
          {[...phrases, ...phrases, ...phrases].map((p, i) => (
            <span key={i} className="inline-flex items-center gap-3">
              <span className="h-2 w-2 flex-none rounded-full bg-green" />
              <span>{p}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                                THE 7 DAYS                                  */
/* ────────────────────────────────────────────────────────────────────────── */

const DAYS = [
  {
    n: 1,
    title: "The Mirror",
    points: [
      "See yourself clearly — who you actually are, not who you should be",
      "Spot the pattern under the persona",
      "Insight: I am not broken. I am patterned.",
    ],
  },
  {
    n: 2,
    title: "Your 3 Stories",
    points: [
      "Identify the three personal narratives running you",
      "Map how each one shapes your daily decisions",
      "Choose which story you want to keep",
    ],
  },
  {
    n: 3,
    title: "Values Under Pressure",
    points: [
      "Examine the choices you actually made — not the ones you say you'd make",
      "Distinguish stated values from lived values",
      "Find the place your real values live: at 2 AM, alone",
    ],
  },
  {
    n: 4,
    title: "Fear & Inhibition",
    points: [
      "Name what you avoid (and the reasons under the reasons)",
      "Find the door your discomfort has been guarding",
      "Drop the inhibition you didn't know you adopted",
    ],
  },
  {
    n: 5,
    title: "Pain → Purpose",
    points: [
      "Discover what's no longer tolerable",
      "Identify the doorways your discomfort is opening",
      "Convert pain into a clear next move",
    ],
  },
  {
    n: 6,
    title: "Identity Shift",
    points: [
      "Differentiate conditioning from your authentic self",
      "Choose what stays. Release what you've outgrown.",
      "Step into the version of you that's been waiting",
    ],
  },
  {
    n: 7,
    title: "Live with Ani",
    points: [
      "Direct dialogue with Ani — space, not advice",
      "Translate 6 days of reflection into one clear move",
      "Walk out with a decision, not a to-do list",
    ],
  },
];

function SevenDays() {
  return (
    <section
      id="journey"
      className="section border-t border-border bg-white"
    >
      <div className="wrap">
        <h2 className="h-display mx-auto max-w-3xl text-center text-[24px] md:text-[34px]">
          So, Here&apos;s How <span className="hl">The 7 Days</span> Work…
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-[14.5px] text-muted md:text-[16px]">
          Each day takes about 20–30 minutes. Short prompt, quiet reflection,
          one insight you carry. Days 1–6 are time-released so you don&apos;t
          binge-skip the work; Day 7 is live with Ani.
        </p>

        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DAYS.map((d) => (
            <article key={d.n} className="day-card">
              <span className="day-pill">
                Day {d.n} {d.n === 7 ? "· Live with Ani" : ""}
              </span>
              <h3 className="text-[18px] font-extrabold leading-snug text-foreground md:text-[19px]">
                {d.title}
              </h3>
              <ul className="mt-1 grid gap-2.5">
                {d.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[14px] text-foreground">
                    <span className="tick mt-0.5">
                      <TickSvg />
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-[520px]">
          <a
            href={TAGMANGO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta w-full"
          >
            Begin My Belief Bioscope · ₹6,999
            <ArrowSvg />
          </a>
          <p className="mt-1.5 text-center text-[12px] text-[#6b7280]">
            Day-3 full-refund clarity guarantee · One-time payment
          </p>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                              WHO THIS IS FOR                               */
/* ────────────────────────────────────────────────────────────────────────── */

function WhoThisIsFor() {
  const fits = [
    "Succeeding externally · feeling unclear internally",
    "Re-running the same conversation in your head at 1 AM",
    "Reading the books, listening to the podcasts — still foggy",
    "Carrying invisible pressure under a composed exterior",
    "Tired of advice. Wanting clarity instead.",
    "Ready for a quiet, structured space to think — not be sold to",
  ];
  const not = [
    "Looking for a hype seminar",
    "Looking for a 5-step framework",
    "Looking for therapy or crisis support",
    "Looking for tactical productivity hacks",
  ];
  return (
    <section className="section border-t border-[#e5f0d2] bg-[#dff4bf]">
      <div className="wrap">
        <h2 className="h-display text-center text-[22px] md:text-[30px]">
          Why The Belief Bioscope™{" "}
          <span className="hl">Workshop?</span>
        </h2>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {fits.map((f, i) => (
            <div key={i} className="why-card">
              <span className="tick">
                <TickSvg />
              </span>
              <p className="text-[14px] leading-relaxed text-foreground">
                {f}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-7 max-w-[820px] rounded-[14px] border border-dashed border-[#cfeab2] bg-white/60 p-4 md:p-5">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#9f1239]">
            Skip this if you&apos;re —
          </p>
          <ul className="mt-2 grid gap-1.5 text-[13.5px] text-[#334155] sm:grid-cols-2">
            {not.map((n, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="cross">
                  <CrossSvg />
                </span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                              WHAT YOU GET                                  */
/* ────────────────────────────────────────────────────────────────────────── */

const INCLUDES: Array<{ tag: string; title: string; body: string; value: string }> = [
  {
    tag: "Bonus #1",
    title: "Full 7-Day Belief Bioscope™ experience",
    body: "Time-released daily reflections that build on each other. 20–30 minutes a day, more clarity than 20 hours of advice.",
    value: "₹10,000+",
  },
  {
    tag: "Bonus #2",
    title: "Two private 1:1 Zero Advice sessions",
    body: "Two 1:1s with ICF-credentialed coaches trained in non-prescriptive guidance. They hold the mirror, you hold the choice.",
    value: "₹10,000",
  },
  {
    tag: "Bonus #3",
    title: "Daily reflection templates — yours forever",
    body: "Beautifully designed prompts you can keep using long after Day 7. Minimal time, deep return.",
    value: "₹5,000",
  },
  {
    tag: "Bonus #4",
    title: "Leadership community access",
    body: "Judgment-free space with other working professionals doing the same quiet work. No promo. No advice. No noise.",
    value: "Invaluable",
  },
];

function WhatYouGet() {
  return (
    <section
      id="what-you-get"
      className="section border-t border-border bg-white"
    >
      <div className="wrap">
        <p className="text-center text-[12px] font-extrabold uppercase tracking-[0.2em] text-green">
          But that&apos;s not all.
        </p>
        <h2 className="h-display mx-auto mt-1 max-w-3xl text-center text-[22px] md:text-[30px]">
          You also get{" "}
          <span className="hl-red">FREE bonuses</span> worth ₹25,000+
        </h2>

        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {INCLUDES.map((it, i) => (
            <article
              key={i}
              className="rounded-[14px] border border-border-green bg-white shadow-[0_12px_24px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col"
            >
              <div className="bg-[#f4ffe6] px-4 py-3 border-b border-border-green text-center">
                <span className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-green">
                  {it.tag}
                </span>
                <div className="mt-1 text-[20px] font-extrabold text-green">
                  {it.value}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-[15.5px] font-extrabold leading-snug text-foreground">
                  {it.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  {it.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-[520px]">
          <a
            href={TAGMANGO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta w-full"
          >
            Claim My Bonuses · ₹6,999
            <ArrowSvg />
          </a>
          <p className="mt-1.5 text-center text-[12px] text-[#6b7280]">
            Get bonuses worth ₹25,000+ FREE on enrolment
          </p>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                              BEFORE / AFTER                                */
/* ────────────────────────────────────────────────────────────────────────── */

const BEFORE = [
  "Re-running the same conversation in your head at 1 AM",
  "Mistaking conditioning for personality",
  "Calling other people for advice you already know",
  "Treating self-doubt as proof",
  "Performing certainty you don't actually feel",
  "Reading another book that didn't change anything",
  "Quietly second-guessing decisions you've already made",
  "Knowing something is off — and not knowing what",
];
const AFTER = [
  "Recognising the pattern before it runs you",
  "Seeing what's yours and what was handed to you",
  "Trusting your own counsel because you can hear it",
  "Naming self-doubt without obeying it",
  "Speaking from your actual centre",
  "Spending energy on what matters — not on managing your head",
  "Making fewer, cleaner decisions",
  "Walking with a quieter clarity others notice",
];

function BeforeAfter() {
  return (
    <section className="section border-t border-[#e5f0d2] bg-[#dff4bf]">
      <div className="wrap">
        <h2 className="h-display text-center text-[22px] md:text-[30px]">
          You Before vs.{" "}
          <span className="hl">You After 7 Days</span>
        </h2>

        <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
          {/* Before */}
          <div className="rounded-2xl border border-[#cfeab2] bg-[#f4ffe6] p-5 shadow-[0_12px_28px_rgba(0,0,0,0.06)] md:p-6">
            <h3 className="text-center text-[16px] font-extrabold text-foreground">
              You Before the Workshop
            </h3>
            <ul className="mt-4 grid gap-2.5">
              {BEFORE.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-[14px] text-foreground"
                >
                  <span className="cross mt-0.5">
                    <CrossSvg />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* VS badge */}
          <div className="grid place-items-center order-first lg:order-none">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#ffd166] text-[14px] font-extrabold text-foreground">
              VS
            </span>
          </div>

          {/* After */}
          <div className="rounded-2xl border border-[#0e2a49] bg-[#12355b] p-5 text-white shadow-[0_12px_28px_rgba(0,0,0,0.06)] md:p-6">
            <h3 className="text-center text-[16px] font-extrabold text-white">
              You After the Workshop
            </h3>
            <ul className="mt-4 grid gap-2.5">
              {AFTER.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-[14px] text-white"
                >
                  <span className="tick mt-0.5">
                    <TickSvg />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-[520px]">
          <a
            href={TAGMANGO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta w-full"
          >
            Begin My Belief Bioscope · ₹6,999
            <ArrowSvg />
          </a>
          <p className="mt-1.5 text-center text-[12px] text-[#334155]">
            Day-3 full-refund clarity guarantee
          </p>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                                ABOUT ANI                                   */
/* ────────────────────────────────────────────────────────────────────────── */

function AboutAni() {
  return (
    <section id="about" className="section border-t border-border bg-white">
      <div className="wrap">
        <h2 className="h-display text-center text-[22px] md:text-[30px]">
          Who Is <span className="hl">Ani</span> And Why Should You Care?
        </h2>

        <div className="mt-6 grid items-stretch gap-7 lg:grid-cols-[480px_1fr] lg:gap-10">
          <figure className="flex flex-col">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border shadow-[0_12px_28px_rgba(0,0,0,0.08)]">
              <Image
                src="/ani-cutout.png"
                alt="Aniruddha Majumdar — Founder, Eliza Coaching"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
            <div className="relative mt-3 rounded-xl bg-green px-4 py-3 text-center text-white shadow-[0_10px_24px_rgba(0,0,0,0.08)]">
              <span className="block text-[18px] font-black tracking-[0.06em] md:text-[22px]">
                ANIRUDDHA MAJUMDAR
              </span>
              <span className="mt-0.5 block text-[12px] opacity-95 md:text-[13.5px]">
                Founder, Eliza Coaching · ICF Credentialed Coach (20+ yrs)
              </span>
            </div>
          </figure>

          <div className="text-[15px] leading-[1.7] text-foreground md:text-[16.5px]">
            <p>
              <b className="font-extrabold">Ani</b> is an ICF Credentialed
              coach who spent two decades inside the corporate world before
              building <b>Eliza Coaching & Consultancy</b>. He&apos;s held
              leadership rooms across India and the US — and kept noticing the
              same pattern.
            </p>
            <p className="mt-3">
              The people who looked the most certain were quietly carrying the
              most fog.
            </p>
            <p className="mt-3">
              Belief Bioscope™ is the distilled version of what actually moves
              those leaders forward — not advice, not motivation, just{" "}
              <span className="hl">
                quiet, structured space to see themselves
              </span>
              .
            </p>
            <p className="mt-3">
              His coaching philosophy is simple: <b>Zero Advice</b>. He holds
              the mirror, asks the question, and stays out of your way. The
              clarity is yours — not borrowed from him.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <CredCard top="20+ yrs" bottom="Inside corporate" />
              <CredCard top="500+" bottom="Leaders coached" />
              <CredCard top="ICF" bottom="Credentialed coach" />
            </div>

            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-extrabold text-foreground underline-offset-4 hover:underline"
            >
              Read Ani&apos;s full story →
            </Link>
          </div>
        </div>
      </div>
    </section>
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

/* ────────────────────────────────────────────────────────────────────────── */
/*                                  PRICING                                   */
/* ────────────────────────────────────────────────────────────────────────── */

function Pricing() {
  return (
    <section id="pricing" className="section border-t border-border bg-white">
      <div className="wrap">
        <h2 className="h-display text-center text-[22px] md:text-[30px]">
          One Launch Price.{" "}
          <span className="hl">All Four Bonuses.</span>
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-[14.5px] text-muted md:text-[16px]">
          One-time payment. Begins immediately on enrolment. Day-3 clarity
          guarantee.
        </p>

        <div className="mx-auto mt-7 grid max-w-[920px] gap-5 lg:grid-cols-[1.05fr_1fr]">
          {/* Stack of value */}
          <div className="card">
            <h3 className="card-h3">
              What you get <span className="bar" aria-hidden />
            </h3>
            <ul className="grid gap-3">
              {INCLUDES.map((it, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-4 border-b border-border pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="flex items-start gap-2.5 text-[14px] text-foreground">
                    <span className="tick mt-0.5">
                      <TickSvg />
                    </span>
                    {it.title}
                  </span>
                  <span className="text-[14px] font-extrabold text-foreground tabular-nums">
                    {it.value}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#f4ffe6] px-3 py-2.5 text-foreground">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-green">
                Stacked total
              </span>
              <span className="text-[20px] font-black tabular-nums">
                ₹25,000+
              </span>
            </div>
          </div>

          {/* Offer */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-foreground bg-foreground p-6 text-white shadow-[0_22px_44px_rgba(11,18,42,0.35)] md:p-8">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-green/30 blur-3xl"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -left-12 h-52 w-52 rounded-full bg-red/30 blur-3xl"
            />
            <div className="relative">
              <span className="pill pill--amber">Launch cohort</span>
              <p className="mt-4 flex items-end gap-2.5">
                <span className="text-[15px] line-through opacity-60">
                  ₹25,000+
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-green">
                  Today
                </span>
              </p>
              <p className="mt-1 text-[60px] font-black leading-none tracking-tight md:text-[72px]">
                ₹6,999
              </p>
              <p className="mt-1 text-[12.5px] text-white/70">
                One-time · ~₹999 / day across 7 days
              </p>

              <a
                href={TAGMANGO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta mt-5 w-full"
              >
                Begin My Belief Bioscope <ArrowSvg />
              </a>
              <ul className="mt-5 grid gap-2.5 text-[13.5px] text-white/85">
                <li className="flex items-center gap-2">
                  <span className="tick">
                    <TickSvg />
                  </span>
                  Day-3 full-refund clarity guarantee
                </li>
                <li className="flex items-center gap-2">
                  <span className="tick">
                    <TickSvg />
                  </span>
                  2 private 1:1 sessions with ICF coaches
                </li>
                <li className="flex items-center gap-2">
                  <span className="tick">
                    <TickSvg />
                  </span>
                  Lifetime access to your reflection templates
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                                GUARANTEE                                   */
/* ────────────────────────────────────────────────────────────────────────── */

function Guarantee() {
  return (
    <section className="section border-t border-[#e5f0d2] bg-[#dff4bf]">
      <div className="wrap">
        <p className="text-center text-[12px] font-extrabold text-red">
          Still not sure?
          <br />
          Here&apos;s our <b className="font-black">DAY-3</b> guarantee
        </p>
        <h2 className="mt-2 text-center text-[18px] font-black text-green md:text-[26px]">
          Feel clearer by Day 3, or get every rupee back.
        </h2>
        <h3 className="text-center text-[16px] font-black text-foreground md:text-[20px]">
          And keep all the bonuses.
        </h3>

        <div className="mx-auto mt-5 max-w-[760px]">
          <span className="pill pill--green-solid">Here&apos;s the deal:</span>
          <ul className="mt-3 grid gap-2.5">
            {[
              "Show up to Days 1, 2, and 3 of the workshop",
              "If you don't feel clearer about yourself by end of Day 3, write to us within 72 hours",
              "We refund every rupee — no questions, no forms, no friction",
              "You keep the daily reflection templates and bonuses regardless",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[14.5px]">
                <span className="tick mt-0.5">
                  <TickSvg />
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-7 max-w-[520px]">
          <a
            href={TAGMANGO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta w-full"
          >
            Begin My Belief Bioscope · ₹6,999
            <ArrowSvg />
          </a>
          <p className="mt-1.5 text-center text-[12px] text-[#334155]">
            Get bonuses worth ₹25,000+ FREE on enrolment
          </p>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                              TESTIMONIALS                                  */
/* ────────────────────────────────────────────────────────────────────────── */

const QUOTES = [
  {
    q: "I came in expecting another framework. I left with three things I'd been pretending not to know about myself for a decade.",
    name: "Senior Director",
    role: "Global SaaS · India",
  },
  {
    q: "Ani doesn't perform coaching. He waits — and somehow that's where the answer was already sitting.",
    name: "Founder",
    role: "Healthcare · Bengaluru",
  },
  {
    q: "Day 3, I cancelled a deal I'd been dragging for six months. It wasn't the deal that was wrong — it was the part of me using it.",
    name: "VP, Engineering",
    role: "Fintech · Pune",
  },
];

function Testimonials() {
  return (
    <section className="section border-t border-border bg-white">
      <div className="wrap">
        <h2 className="h-display text-center text-[22px] md:text-[30px]">
          What Leaders Say{" "}
          <span className="hl">After 7 Days</span>
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {QUOTES.map((t, i) => (
            <figure
              key={i}
              className="rounded-2xl border border-border bg-[#fbfcfe] p-5 shadow-[0_12px_28px_rgba(0,0,0,0.06)] md:p-6"
            >
              <span
                aria-hidden
                className="block text-[44px] leading-none text-green/60"
              >
                &ldquo;
              </span>
              <blockquote className="mt-1 text-[15.5px] font-medium leading-snug text-foreground">
                {t.q}
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-[12.5px] font-extrabold text-white">
                  {t.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <span className="text-[12.5px]">
                  <span className="block font-extrabold text-foreground">
                    {t.name}
                  </span>
                  <span className="block text-muted">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                                    FAQ                                     */
/* ────────────────────────────────────────────────────────────────────────── */

const FAQ = [
  {
    q: "When does my cohort start?",
    a: "The next cohort begins this Friday. You can begin the moment you enrol — Day 1 unlocks immediately, and the rest is time-released so you don't binge-skip the reflection.",
  },
  {
    q: "Is this therapy?",
    a: "No. Belief Bioscope™ is a coaching and self-reflection experience — not psychotherapy, counselling, or a medical service. If you're navigating a clinical condition, please work with a qualified mental-health professional in parallel.",
  },
  {
    q: "Will I get advice?",
    a: "No, by design. Ani's coaching philosophy is Zero Advice. We hold the mirror, ask the question, and stay out of your way. The clarity is yours, not borrowed from us.",
  },
  {
    q: "How much time does it actually take?",
    a: "About 20–30 minutes a day for 6 days, plus a final live conversation with Ani on Day 7. The reflections are designed to fit before your morning meeting, not in place of it.",
  },
  {
    q: "Is the experience live or recorded?",
    a: "Days 1–6 are time-released reflections you do at your own pace. Day 7 is a live session with Ani. The two private 1:1 Zero Advice sessions are also live and scheduled to fit your calendar.",
  },
  {
    q: "What if it doesn't work for me?",
    a: "If by Day 3 you don't feel clearer about yourself, write to us within 72 hours and we'll refund the full amount — no questions, no forms. You keep the reflection templates regardless.",
  },
  {
    q: "Who is this NOT for?",
    a: "This isn't a hype seminar, a productivity hack, or a tactical coaching programme. If you want a 5-step framework or someone to tell you what to do, please skip this one with our blessing.",
  },
];

function Faq() {
  return (
    <section id="faq" className="section border-t border-border bg-white">
      <div className="wrap max-w-[980px]">
        <h2 className="h-display text-center text-[22px] md:text-[30px]">
          Frequently Asked Questions
        </h2>
        <div className="mx-auto mt-2 h-[3px] w-[92px] rounded bg-gradient-to-r from-[#ff7a18] to-[#ffb86c] opacity-70" />

        <div className="mt-6">
          <FaqAccordion items={FAQ} />
        </div>
        <p className="mt-6 text-center text-[13px] text-muted">
          Still wondering?{" "}
          <a
            href={`mailto:${BRAND.email}`}
            className="font-extrabold text-foreground underline-offset-4 hover:underline"
          >
            {BRAND.email}
          </a>
          . We answer within 2 business days.
        </p>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*                                FINAL CTA                                   */
/* ────────────────────────────────────────────────────────────────────────── */

function FinalCta() {
  return (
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
            <span className="pill pill--green-solid">Ready when you are</span>
            <h2 className="mt-4 text-[26px] font-black leading-[1.1] tracking-tight md:text-[44px]">
              The clarity is{" "}
              <span className="text-green">already yours</span>.
              <br />
              <span className="text-white/70">We just help you find it.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[14.5px] text-white/85 md:text-[16px]">
              7 days. 20 min a day. Two real 1:1 sessions. One Zero Advice
              guarantee.
              <br />
              ₹6,999 — one-time.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={TAGMANGO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
              >
                Begin My Belief Bioscope
                <ArrowSvg />
              </a>
              <Link
                href="#journey"
                className="text-[14px] font-extrabold text-white/85 underline-offset-4 hover:underline"
              >
                Re-read the 7 days →
              </Link>
            </div>
            <p className="mt-5 text-[11.5px] uppercase tracking-[0.28em] text-white/60">
              Filling fast · Only 12 seats this round
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
