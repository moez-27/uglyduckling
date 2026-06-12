import React from "react";
import { Reveal } from "@/components/Reveal";

export const Problem = () => (
  <section id="problem" data-testid="problem-section" className="bg-bone py-20 md:py-28">
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <Reveal>
        <p className="eyebrow text-emerald mb-5">The real problem</p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-ink max-w-3xl">
          You&rsquo;re Not Losing to Better Businesses.{" "}
          <span className="italic font-light text-emerald">You&rsquo;re Losing to More Findable Ones.</span>
        </h2>
      </Reveal>
      <div className="mt-8 space-y-5 text-ink/85 text-lg leading-relaxed max-w-prose">
        <Reveal delay={120} as="p">
          Right now, someone in your suburb is searching for exactly what you offer. They&rsquo;ll find three options on Google. If you&rsquo;re not one of them, you don&rsquo;t even get a chance to be chosen — and a competitor who isn&rsquo;t half as good as you gets the booking.
        </Reveal>
        <Reveal delay={200} as="p">
          Meanwhile your website (if you have one) loads slowly, says little, and quietly turns visitors away. Every day it leaks customers you already paid to attract.
        </Reveal>
        <Reveal delay={280} as="p" className="font-display text-2xl md:text-[1.7rem] text-ink leading-snug pt-2 border-l-2 border-swan-gold pl-5">
          It doesn&rsquo;t have to stay this way. The businesses winning your market aren&rsquo;t smarter — they just have the system. That&rsquo;s the only thing standing between you and being booked out.
        </Reveal>
      </div>
    </div>
  </section>
);

export default Problem;
