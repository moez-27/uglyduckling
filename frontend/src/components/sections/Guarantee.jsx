import React from "react";
import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const Guarantee = () => (
  <section id="guarantee" data-testid="guarantee-section" className="forest-bg grain text-bone py-20 md:py-28">
    <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
      <Reveal>
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-swan-gold/15 text-swan-gold ring-1 ring-swan-gold/30">
          <ShieldCheck size={26} strokeWidth={1.6} />
        </div>
      </Reveal>
      <Reveal delay={80}>
        <p className="eyebrow text-swan-gold mt-6">Our guarantee</p>
      </Reveal>
      <Reveal delay={160}>
        <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-bone mt-3">
          The Risk Is Ours, <span className="italic font-light" style={{ color: "#E6C679" }}>Not Yours</span>.
        </h2>
      </Reveal>
      <Reveal delay={240}>
        <p className="mt-7 text-bone/85 text-lg leading-relaxed max-w-2xl mx-auto">
          We&rsquo;re so confident in the system that we don&rsquo;t hide behind contracts. If your new site isn&rsquo;t live and working within 21 days, the build is free. And if you&rsquo;re not getting more enquiries in your first 90 days, we keep working — at no extra cost — until you do.
        </p>
      </Reveal>
    </div>
  </section>
);

export default Guarantee;
