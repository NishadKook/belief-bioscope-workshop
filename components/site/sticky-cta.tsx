import { TAGMANGO_URL } from "@/lib/constants";

export function StickyCta() {
  return (
    <div className="sticky-cta">
      <div className="sticky-cta-wrap">
        <div className="text-[14px] leading-tight text-foreground md:text-[15.5px]">
          <b className="font-extrabold">Filling Fast</b> · Only 12 seats this
          cohort
          <span className="mt-0.5 block text-[12px] text-[#334155] md:text-[13.5px]">
            Day-3 clarity guarantee · Begins this Friday
          </span>
        </div>
        <a
          href={TAGMANGO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta !rounded-2xl"
        >
          Begin My Belief Bioscope · ₹6,999
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h14M13 5l7 7-7 7"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
