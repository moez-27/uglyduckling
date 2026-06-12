import React from "react";
import { Reveal } from "@/components/Reveal";

/**
 * SELECTED WORK — HIDDEN FOR LAUNCH.
 * This component is intentionally NOT imported anywhere on the live site.
 * Switch on later (after the first real client build) by importing and
 * rendering <SelectedWork /> from Home.jsx after <WhyTrustUs />. Until then,
 * the "See It Before You Buy" demo offer in WhyTrustUs carries this job.
 */
export const SelectedWork = ({ items = [] }) => (
  <section id="selected-work" data-testid="selected-work-section" className="bg-bone py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <Reveal>
        <p className="eyebrow text-emerald mb-5">Selected work</p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-ink">
          A Few of the Businesses We&rsquo;ve Made{" "}
          <span className="italic font-light text-emerald">The Obvious Choice</span>.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.id || i} delay={i * 100}>
            <article className="card-lift rounded-2xl bg-paper border border-sand overflow-hidden">
              <div className="aspect-[16/10] bg-bone flex items-center justify-center text-stone text-xs uppercase tracking-[0.2em]">
                {it.placeholder || "site-mockup"}
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl text-ink">{it.title}</h3>
                <p className="text-ink/70 text-sm mt-2">{it.result}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default SelectedWork;
