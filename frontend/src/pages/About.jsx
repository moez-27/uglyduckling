import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SwanLine } from "@/components/brand/SwanLine";
import { Reveal } from "@/components/Reveal";

const WHY = [
  {
    title: "Obsessed with results, not vanity.",
    body: "We measure success by enquiries, bookings, and regulars — not award badges or follower counts.",
  },
  {
    title: "Systems, not one-off projects.",
    body: "Anyone can build a website. We build a loop that keeps filling your calendar long after launch.",
  },
  {
    title: "Respect for your time and money.",
    body: "No jargon. No lock-in. You own everything we build. Always.",
  },
  {
    title: "We practise what we preach.",
    body: "This site was built by the same hands that&rsquo;ll build yours. If you like how it feels, that&rsquo;s the standard.",
  },
];

export default function About() {
  useEffect(() => { document.title = "About — Ugly Duckling Growth"; }, []);
  return (
    <main data-testid="about-page" className="bg-bone pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-emerald mb-5">Our story</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-ink max-w-4xl">
            We Built This Company for the Businesses That Were{" "}
            <span className="italic font-light text-emerald">Never Really Ugly</span> — Just Unseen.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-ink/75 text-lg leading-relaxed max-w-prose">
            Every great local business has the same hidden problem: being good was never enough to be chosen. The internet rewards the findable, not the best. We started Ugly Duckling Growth to fix that injustice for the people who deserve it most — the owners who actually care.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-16 grid gap-6 md:grid-cols-2">
        {WHY.map((w, i) => (
          <Reveal key={w.title} delay={i * 100}>
            <article className="card-lift h-full rounded-2xl bg-paper border border-sand p-7 md:p-9">
              <span className="dot" />
              <h2 className="font-display text-2xl md:text-[1.6rem] text-ink mt-5 leading-snug">{w.title}</h2>
              <p className="mt-3 text-ink/75 leading-relaxed" dangerouslySetInnerHTML={{ __html: w.body }} />
            </article>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-20">
        <div className="rounded-3xl forest-bg grain text-bone p-8 md:p-14 grid gap-10 md:grid-cols-12 items-center overflow-hidden">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow text-swan-gold">From the founder</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-3xl md:text-[2.5rem] text-bone mt-4 leading-[1.05]">
                A note from the person who&rsquo;ll be doing the work.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 text-bone/85 leading-relaxed max-w-prose">
                I&rsquo;ve watched too many brilliant local businesses lose to lazy ones with louder marketing. That&rsquo;s why this exists. If we work together, you get my full attention, real systems, and an honest plan — not a deck. If it doesn&rsquo;t work in 90 days, I keep going until it does.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <Link
                to="/contact"
                data-testid="about-cta"
                className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                Let&rsquo;s make your business the local favourite <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={200}>
              {/* Real founder photo slot. Until provided, use the brand mark with a clean typographic treatment. */}
              <div data-slot="founder-photo" className="relative aspect-square max-w-[360px] mx-auto rounded-3xl border border-bone/15 overflow-hidden">
                <SwanLine className="absolute inset-0 w-full h-full p-8" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                  <p className="font-display text-bone text-xl">The Founder</p>
                  <p className="text-bone/65 text-xs mt-1 tracking-[0.18em] uppercase">Photo coming soon</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
