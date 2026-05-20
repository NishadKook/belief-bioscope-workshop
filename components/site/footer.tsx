import Image from "next/image";
import Link from "next/link";
import { BRAND, TAGMANGO_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white px-4 pt-8 pb-6 md:px-6">
      <div className="mx-auto max-w-[1140px]">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr_1fr] md:items-start">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-[15px] font-extrabold text-foreground"
            >
              {BRAND.name}
              <sup className="ml-0.5 text-[10px] font-bold text-green">
                {BRAND.trademark}
              </sup>
            </Link>
            <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">
              A 7-day workshop for working professionals who don&apos;t want
              one more piece of advice. We hold the mirror — you choose
              differently.
            </p>
            <div className="mt-4 inline-block rounded-lg bg-bg-soft px-3 py-2">
              <Image
                src="/coaching.png"
                alt="Zero Advice Coach"
                width={400}
                height={100}
                className="h-9 w-auto md:h-10"
              />
            </div>
          </div>

          <div className="text-[13.5px]">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted">
              Quick links
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link href="/#journey" className="text-foreground/85 hover:text-foreground">
                The 7 Days
              </Link>
              <Link
                href="/#what-you-get"
                className="text-foreground/85 hover:text-foreground"
              >
                What you get
              </Link>
              <Link
                href="/#pricing"
                className="text-foreground/85 hover:text-foreground"
              >
                Pricing
              </Link>
              <Link href="/#faq" className="text-foreground/85 hover:text-foreground">
                FAQ
              </Link>
              <Link
                href="/about"
                className="text-foreground/85 hover:text-foreground"
              >
                About Ani
              </Link>
            </div>
          </div>

          <div className="text-[13.5px]">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted">
              Contact
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="mt-3 block text-foreground hover:underline"
            >
              {BRAND.email}
            </a>
            <p className="mt-1 text-[12.5px] italic text-muted">
              We respond within 2 business days.
            </p>
            <a
              href={TAGMANGO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta mt-5 !text-[14px] !px-5 !py-3"
            >
              Begin My Belief Bioscope
            </a>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-2 border-t border-border pt-5 text-[12px] text-muted md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND.parent}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5">
            <Link href="/terms" className="hover:text-foreground">
              Terms & Conditions
            </Link>
            <Link href="/about" className="hover:text-foreground">
              About
            </Link>
            <a
              href={`mailto:${BRAND.email}`}
              className="hover:text-foreground"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
