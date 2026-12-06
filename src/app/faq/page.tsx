import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing FAQ",
  description:
    "Answers to common roofing questions: costs, repairs vs. replacement, inspections, storm damage, insurance, materials, and how PeakGuard Roofing's free estimates work.",
  path: "/faq",
});

const FAQS = [
  {
    question: "What exactly does PeakGuard Roofing do?",
    answer:
      "PeakGuard Roofing is a nationwide referral service. We connect homeowners across the United States with experienced local roofing professionals who inspect the roof, explain what it needs, and carry out the work. We do not operate roofing crews ourselves and we do not claim offices in cities where we have none.",
  },
  {
    question: "Is the estimate really free? What is the catch?",
    answer:
      "Yes, it is free, and there is no catch. The inspection and the written estimate cost you nothing and carry no obligation. You receive the scope, the materials, and the price in writing, and you decide in your own time whether to go ahead. Nobody will pressure you to commit on the spot.",
  },
  {
    question: "How is a roof replacement priced?",
    answer:
      "By the roof itself: its size and pitch, the material you choose, the condition of the deck underneath, and how much tear-off and disposal is involved. There is no honest flat price for a roof, which is why every estimate starts with a free inspection and a written quote that lists each of those items.",
  },
  {
    question: "Should I repair my roof or replace it?",
    answer:
      "It comes down to age, spread, and frequency. A single leak in an otherwise sound roof is usually a repair. Leaks that keep returning in different places, shingles curling or losing granules across large areas, or a roof near the end of its service life point toward replacement. The free inspection is how you find out which one applies to your roof — and a good roofer will tell you honestly either way.",
  },
  {
    question: "How long will a new roof last?",
    answer:
      "It depends on the material, the installation, and the ventilation. A well-installed architectural shingle roof commonly serves for two decades or more; metal roofs are known for much longer service life. Poor ventilation or sloppy installation can shorten any roof's life significantly, which is why the quality of the work matters as much as the material.",
  },
  {
    question: "Do I need a roof inspection if there is no visible leak?",
    answer:
      "It is worth having one, especially once a year and after any major storm. Many roof problems — lifted shingle seals, hail bruising, failing flashing, soft decking — are invisible from the ground and only show up inside the house months later, when the damage is far more expensive to fix.",
  },
  {
    question: "My roof was damaged in a storm. What should I do first?",
    answer:
      "Stay safe and do not climb onto a wet or damaged roof. If water is coming in, contain it with buckets, move valuables away, and call for help — emergency tarping can stop further water entry. Then request an inspection: the full damage should be documented with photos before any repair, so you have a clear record.",
  },
  {
    question: "Will my insurance pay for storm damage?",
    answer:
      "Storm damage is often covered, but it depends on your policy, the cause of the damage, and the age and condition of your roof. A documented inspection with photos gives you the record you need to talk to your insurer. Your roofer documents the damage; your insurer decides the claim — we cannot promise a coverage outcome.",
  },
  {
    question: "Which roofing material should I choose?",
    answer:
      "Architectural asphalt shingles are the most common choice — a good balance of cost, appearance, and service life. Metal costs more up front but lasts longer and needs less maintenance. Tile and slate suit specific home styles and structures. The right answer depends on your roof's pitch, your climate, and your budget, and your roofer can walk you through the honest trade-offs.",
  },
  {
    question: "Can roofing work be done while I am at home — or away?",
    answer:
      "Most homeowners are not home during the work itself, and that is fine. Your roofer will agree on access, parking, and a final walkthrough with you in advance. Expect noise during work hours on a replacement, and plan around that. You inspect the finished roof together before the job is signed off.",
  },
  {
    question: "What if it rains during my roofing project?",
    answer:
      "Roofers watch the forecast and plan around it. If rain arrives mid-job, the exposed roof is covered and sealed the same day, and work resumes when conditions are safe and dry enough for a proper installation. Permanent repairs need a dry surface to seal properly.",
  },
  {
    question: "Do you serve my area?",
    answer:
      "PeakGuard Roofing is a nationwide service, and your project is handled by a roofing professional who works in your area. We do not publish a list of cities we claim to have offices in, because we do not operate local branches. The honest check is your ZIP code: call us for a free estimate and your request is matched with a local roofer who covers your area — see our Service Areas page for how that works.",
  },
  {
    question: "How do I get started?",
    answer:
      "Call us with your name, phone, ZIP code, and a short description of what your roof needs — it takes about two minutes. A local roofing professional will contact you to schedule the free inspection, and after that you receive your written estimate.",
  },
];

export default function FaqPage() {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }}
      />

      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Frequently Asked Questions
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Roofing FAQ
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            Straight answers to the questions homeowners ask most — about
            costs, repairs, replacements, storm damage, insurance, and how
            PeakGuard Roofing works.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <Faq faqs={FAQS} idPrefix="faq-page" />
          <p className="mt-8 text-center leading-relaxed text-slate-600">
            Still have a question?{" "}
            <Link href="/contact" className="font-bold text-orange hover:text-orange-dark">
              Contact us
            </Link>{" "}
            or{" "}
            <a
              href={phoneHref}
              className="font-bold text-orange hover:text-orange-dark"
            >
              call {phoneDisplay}
            </a>{" "}
            and ask the local roofer directly at your inspection.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Got a roof question only an inspection can answer?"
        text="Request a free inspection and a written estimate from a local roofing professional — free and with no obligation."
      />
    </>
  );
}
