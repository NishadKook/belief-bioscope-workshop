import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Terms & Conditions — ${BRAND.name}`,
  description: `Terms & Conditions for the ${BRAND.name}™ programme by ${BRAND.parent}.`,
};

const TERMS = [
  {
    title: "1. Acceptance of Terms",
    body: `By purchasing or enrolling in the ${BRAND.name}${BRAND.trademark} programme, you confirm that you have read, understood, and agree to be bound by these Terms & Conditions. If you do not agree, please do not enrol or use the service.`,
  },
  {
    title: "2. About the Service",
    body: `${BRAND.name}${BRAND.trademark} is a 7-day digital self-reflection programme that includes daily reflection prompts, two private 1:1 coaching sessions with ICF-certified coaches, and access to a private community group. The programme is delivered entirely online and is offered by ${BRAND.parent}.`,
  },
  {
    title: "3. Not Therapy or Medical Advice",
    body: `${BRAND.name}${BRAND.trademark} is a coaching and self-reflection experience. It is NOT psychotherapy, counselling, medical advice, mental-health treatment, diagnosis, or a substitute for any of these. If you are experiencing a mental-health condition or are in crisis, please consult a qualified medical or mental-health professional. ${BRAND.parent} is not liable for any decisions, actions, or outcomes you experience based on the content of this programme.`,
  },
  {
    title: "4. Eligibility",
    body: "You must be at least 18 years old to enrol. By enrolling, you confirm that you meet this requirement and that all information you provide is accurate and current.",
  },
  {
    title: "5. Payment, Pricing & Refunds",
    body: "The current programme fee is ₹6,999 (one-time). We offer a 3-day money-back guarantee: if by Day 3 of the programme you do not feel clearer about yourself, you may request a full refund within 72 hours of programme start — no questions asked. After the 3-day window, the fee is non-refundable. All payments are processed through our payment partner (TagMango); we do not store your card details.",
  },
  {
    title: "6. Programme Access & Conduct",
    body: "Access to the community and the coaching sessions is granted for your personal, non-commercial use only. You agree to communicate respectfully with coaches and other members. We reserve the right to suspend or terminate your access without refund if you violate community guidelines, behave abusively, harass other members, or breach these Terms.",
  },
  {
    title: "7. Intellectual Property",
    body: `All content within the ${BRAND.name}${BRAND.trademark} programme — including reflection templates, frameworks, recordings, written materials, the ${BRAND.name}${BRAND.trademark} name, logo, and branding — is the intellectual property of ${BRAND.parent}. You may not copy, reproduce, redistribute, sell, publicly share, or use this content for any commercial purpose without our prior written permission.`,
  },
  {
    title: "8. Confidentiality",
    body: "What is shared in your private 1:1 sessions and within the community is treated as confidential by our coaches and is expected to be treated as confidential by all participants. You agree not to record sessions or share other members' personal stories outside the community without their explicit permission.",
  },
  {
    title: "9. Limitation of Liability",
    body: `To the maximum extent permitted by law, ${BRAND.parent}, its founders, coaches, contractors, and team members shall not be liable for any indirect, incidental, consequential, special, or punitive damages — including but not limited to emotional distress, loss of income, loss of data, or business losses — arising from or related to your participation in the programme. Our total aggregate liability in any event shall be limited to the amount you actually paid for the programme.`,
  },
  {
    title: "10. No Guarantee of Results",
    body: "While the programme is designed to support clarity and personal insight, individual outcomes vary. We make no representation, warranty, or guarantee that you will achieve any specific result, transformation, or improvement.",
  },
  {
    title: "11. Privacy",
    body: "We collect only the information needed to deliver the programme — your name, email address, and payment details (the last of which are processed by our payment partner). We do not sell, rent, or trade your personal information to third parties. Your data is used solely to deliver the programme and to communicate with you about it.",
  },
  {
    title: "12. Changes to These Terms",
    body: "We may update these Terms from time to time. The most current version will always be posted on this page with the updated date below. Your continued use of the programme after any changes constitutes your acceptance of the revised Terms.",
  },
  {
    title: "13. Governing Law & Jurisdiction",
    body: "These Terms are governed by and construed in accordance with the laws of India. Any disputes arising from or in connection with these Terms or the programme shall be subject to the exclusive jurisdiction of the competent courts in Mumbai, India.",
  },
  {
    title: "14. Contact",
    body: `For any questions about these Terms, refunds, or the programme generally, please reach out to us at ${BRAND.email}. We aim to respond within 2 business days.`,
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      <article className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <header>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#7A8B7B]">
              The fine print
            </p>
            <h1 className="mt-4 font-serif font-light text-4xl leading-[1.05] text-[#2D2A26] md:text-6xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-5 max-w-xl text-base italic text-[#6B6259]">
              Plain English. Please read once before enrolling.
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[#A8A096]">
              Last updated: April 2026
            </p>
          </header>

          <div className="mt-14 space-y-10">
            {TERMS.map((t) => (
              <section key={t.title}>
                <h2 className="font-serif font-light text-xl text-[#2D2A26] md:text-2xl">
                  {t.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#6B6259] md:text-base">
                  {t.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-16 border-t border-[#E5DED2] pt-8 text-sm text-[#6B6259]">
            <p>
              These Terms govern your use of the {BRAND.name}
              {BRAND.trademark} programme.
            </p>
            <p className="mt-2 italic">
              An offering from {BRAND.parent}.
            </p>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
