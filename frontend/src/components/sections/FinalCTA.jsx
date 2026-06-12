import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Check } from "lucide-react";
import { SwanBadge } from "@/components/brand/SwanBadge";
import { Reveal } from "@/components/Reveal";
import { buildWhatsAppLink } from "@/lib/contact";

const TRUST = ["Free", "30 minutes", "You keep the plan"];

export const FinalCTA = () => (
  <section id="final-cta" data-testid="final-cta-section" className="forest-bg grain text-bone py-24 md:py-32 relative overflow-hidden">
    <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full opacity-25 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(201,162,75,0.55), transparent 60%)" }} />

    <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
      <Reveal>
        <div className="flex justify-center"><SwanBadge size={48} /></div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="font-display text-[2.2rem] sm:text-5xl md:text-6xl leading-[1.02] text-bone mt-7">
          Your Business Was Never the Ugly Duckling.{" "}
          <span className="italic font-light" style={{ color: "#E6C679" }}>Let&rsquo;s Show Everyone the Swan.</span>
        </h2>
      </Reveal>
      <Reveal delay={160}>
        <p className="mt-7 text-bone/85 text-lg leading-relaxed max-w-2xl mx-auto">
          Book your free Growth Audit. Walk away with a clear plan — no pressure, no jargon, no obligation.
        </p>
      </Reveal>
      <Reveal delay={240}>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact"
            data-testid="final-cta-audit"
            className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold"
          >
            Get My Free Growth Audit <ArrowRight size={16} />
          </Link>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="final-cta-whatsapp"
            className="btn-ghost-light inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold"
          >
            <MessageCircle size={16} /> Message us on WhatsApp
          </a>
        </div>
      </Reveal>
      <Reveal delay={320}>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {TRUST.map((t) => (
            <li key={t} className="inline-flex items-center gap-2 text-bone/85 text-sm">
              <Check size={15} className="text-swan-gold" /> {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default FinalCTA;
