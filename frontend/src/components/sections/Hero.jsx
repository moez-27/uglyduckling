import React from "react";
import { Link } from "react-router-dom";
import { Check, MessageCircle, ArrowRight } from "lucide-react";
import { SwanLine } from "@/components/brand/SwanLine";
import { Reveal } from "@/components/Reveal";
import { buildWhatsAppLink } from "@/lib/contact";

const FUDS = [
  "No lock-in contracts",
  "You own everything we build",
  "Free audit, zero pressure",
  "Live in 21 days",
];

export const Hero = () => (
  <section data-testid="hero-section" className="relative forest-bg grain pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
    {/* Soft floating brand accents */}
    <div className="absolute -top-24 -left-20 w-[420px] h-[420px] rounded-full opacity-30 blur-3xl" style={{ background: "radial-gradient(circle, rgba(201,162,75,0.45), transparent 60%)" }} />
    <div className="absolute -bottom-24 -right-20 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, rgba(31,111,84,0.7), transparent 60%)" }} />

    <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div className="lg:col-span-7 text-bone">
        <Reveal delay={0}>
          <p className="eyebrow text-swan-gold mb-5">
            For local businesses ready to stop being the best-kept secret.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="hero-title text-bone">
            Become the Business{" "}
            <span className="italic font-light" style={{ color: "#E6C679" }}>Everyone in Your Area</span>{" "}
            Already Knows About.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-bone/85 text-base md:text-lg leading-relaxed max-w-prose">
            We build the website, Google presence, and follow-up systems that turn strangers into customers and customers into regulars — done-for-you, live in 21 days, so you can run your business while we fill it.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              data-testid="hero-cta-primary"
              className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              Get My Free Growth Audit <ArrowRight size={16} />
            </Link>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-cta-whatsapp"
              className="btn-ghost-light inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              <MessageCircle size={16} /> Message us on WhatsApp
            </a>
          </div>
        </Reveal>
        <Reveal delay={320}>
          <p className="mt-5 text-stone-300/80 text-xs sm:text-sm" style={{ color: "#A8A29A" }}>
            Most clients invest between $999 and $4,500 to build their growth system.
          </p>
        </Reveal>
        <Reveal delay={400}>
          <ul className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-3 max-w-2xl">
            {FUDS.map((f) => (
              <li key={f} className="flex items-start gap-2 text-bone/85 text-xs sm:text-[13px] leading-snug">
                <Check size={14} className="mt-0.5 shrink-0 text-swan-gold" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Right column: brand mark + empty browser mockup placeholder */}
      <div className="lg:col-span-5 relative">
        <Reveal delay={200} className="relative">
          <div className="relative aspect-[5/6] max-w-[460px] mx-auto">
            <div
              className="absolute inset-0 rounded-[28px] border border-bone/15"
              style={{ background: "linear-gradient(160deg, rgba(247,243,236,0.06), rgba(247,243,236,0.02))" }}
            />
            <SwanLine className="absolute inset-0 w-full h-full p-8" />
            {/* Empty browser/laptop mockup slot (work-mockup) */}
            <div
              data-testid="work-mockup-slot"
              data-slot="work-mockup"
              className="absolute -bottom-8 -left-8 w-[78%] rotate-[-3deg] rounded-xl border border-bone/15 bg-paper/95 shadow-2xl overflow-hidden"
              style={{ boxShadow: "0 30px 60px -25px rgba(0,0,0,0.55)" }}
            >
              <div className="flex items-center gap-1.5 px-3 py-2 border-b border-sand bg-bone">
                <span className="w-2 h-2 rounded-full bg-[#E27C5B]" />
                <span className="w-2 h-2 rounded-full bg-[#E0BC65]" />
                <span className="w-2 h-2 rounded-full bg-[#7FB58F]" />
                <span className="ml-3 text-[10px] text-stone tracking-wide">localfavourite.co</span>
              </div>
              <div className="aspect-[16/10] bg-bone flex items-center justify-center">
                <span className="text-[10px] uppercase tracking-[0.18em] text-stone">your-future-site.com</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Hero;
