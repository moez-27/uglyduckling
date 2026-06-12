import React from "react";
import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    n: "01",
    title: "The Growth Audit (free).",
    body: "We map exactly where you're leaking customers and what it's costing you. You keep the plan whether we work together or not.",
  },
  {
    n: "02",
    title: "We Build Your Growth System.",
    body: "Website, Google presence, lead capture, follow-up — done-for-you in 21 days. You stay focused on your business.",
  },
  {
    n: "03",
    title: "You Get Found, Booked, and Remembered.",
    body: "More enquiries, more reservations, more regulars — with clear proof it's working every month.",
  },
];

export const HowItWorks = () => (
  <section id="how-it-works" data-testid="how-it-works-section" className="emerald-bg grain text-bone py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="max-w-3xl">
        <Reveal>
          <p className="eyebrow text-swan-gold mb-5">The path</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-bone">
            Three Steps to Becoming the{" "}
            <span className="italic font-light" style={{ color: "#E6C679" }}>Local Favourite</span>.
          </h2>
        </Reveal>
      </div>

      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 140} as="li">
            <div className="h-full rounded-2xl border border-bone/15 bg-forest/40 backdrop-blur p-7 md:p-8 transition-colors hover:border-swan-gold/50">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl text-swan-gold leading-none">{s.n}</span>
                <span className="h-px flex-1 bg-bone/20" />
              </div>
              <h3 className="font-display text-2xl text-bone mt-6 leading-snug">{s.title}</h3>
              <p className="mt-3 text-bone/80 leading-relaxed">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;
