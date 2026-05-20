import Link from "next/link";
import { TAGMANGO_URL, BRAND } from "@/lib/constants";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-[1140px] items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-[16.5px] font-extrabold tracking-tight text-foreground"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-foreground text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
            </svg>
          </span>
          <span>
            {BRAND.name}
            <sup className="ml-0.5 text-[10px] font-bold text-green">
              {BRAND.trademark}
            </sup>
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-[13.5px] font-semibold text-muted md:flex">
          <Link href="/#journey" className="hover:text-foreground">
            The 7 Days
          </Link>
          <Link href="/#what-you-get" className="hover:text-foreground">
            What you get
          </Link>
          <Link href="/about" className="hover:text-foreground">
            About Ani
          </Link>
          <Link href="/#pricing" className="hover:text-foreground">
            Pricing
          </Link>
          <Link href="/#faq" className="hover:text-foreground">
            FAQ
          </Link>
        </div>

        <a
          href={TAGMANGO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta !rounded-full !px-4 !py-2.5 !text-[13.5px]"
        >
          Begin · ₹6,999
        </a>
      </nav>
    </header>
  );
}
