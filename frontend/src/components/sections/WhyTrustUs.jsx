import React from "react";
import { Sparkles, ShieldCheck, KeyRound, Eye } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const CARDS = [
  {
    icon: Sparkles,
    title: "The Proof Is This Page.",
    body: "The site you're reading was built by the same hands that'll build yours. If you like how this feels, that's what we'll do for your customers.",
  },
  {
    icon: ShieldCheck,
    title: "The Risk Is Ours.",
    body: "Live in 21 days or the build is free. Real enquiries in 90 days or we keep working until you get them.",
  },
  {
    icon: KeyRound,
    title: "You Own Everything.",
    body: "No lock-in contracts. No held-hostage logins. Leave any time and keep it all.",
  },
  {
    icon: Eye,
    title: "See It Before You Buy.",
    body: "Qualified businesses get a free demo of their reimagined site — so you see exactly what's possible before you decide anything.",
  },
];

export const WhyTrustUs = () => (
  <section id="why-trust" data-testid="why-trust-section" className="bg-bone py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="max-w-3xl">
        <Reveal>
          <p className="eyebrow text-emerald mb-5">Why trust us</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-ink">
            A New Name, Built on an{" "}
            <span className="italic font-light text-emerald">Old-Fashioned Standard</span>.
          </h2>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-5 md:gap-6 md:grid-cols-2">
        {CARDS.map((c, i) => {
          const Icon = c.icon;
          return (
            <Reveal key={c.title} delay={i * 100}>
              <article
                data-testid={`trust-card-${i}`}
                className="card-lift h-full rounded-2xl bg-paper border border-sand p-7 md:p-9"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-emerald/10 text-emerald">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <span className="dot" />
                </div>
                <h3 className="font-display text-2xl md:text-[1.65rem] text-ink mt-6 leading-snug">{c.title}</h3>
                <p className="mt-3 text-ink/75 leading-relaxed">{c.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>

    {/*
      ────────────────────────────────────────────────────────────
      SECTION 5b — Selected Work (HIDDEN until real client work exists)
      Build it, keep it commented out for launch. Switch ON later by
      importing <SelectedWork /> here once portfolio entries are real.
      File: components/sections/SelectedWork.jsx
      ────────────────────────────────────────────────────────────
    */}
  </section>
);

export default WhyTrustUs;
