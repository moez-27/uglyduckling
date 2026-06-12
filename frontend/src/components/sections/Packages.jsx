import React from "react";
import { Link } from "react-router-dom";
import { Check, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const PACKAGES = [
  {
    id: "foundation",
    name: "Foundation",
    quote: "Get me online and found.",
    body: "Conversion-built website + Google presence basics. Best for businesses that just need a strong, findable home online.",
    includes: ["Conversion-built website", "Google presence basics", "Mobile-first build", "Launch in 21 days"],
  },
  {
    id: "growth",
    name: "Growth System",
    quote: "Build me the full system.",
    body: "Website + full local SEO + Google Profile + lead capture + CRM + retention follow-ups + monthly reporting. The complete loop: get found, convert, retain.",
    includes: [
      "Website + full local SEO",
      "Google Business Profile",
      "Lead capture + CRM",
      "Retention follow-ups",
      "Monthly reporting",
    ],
    popular: true,
  },
  {
    id: "domination",
    name: "Market Domination",
    quote: "Make me #1 in my area.",
    body: "Everything in Growth System + ongoing conversion optimisation, advanced retention, and a monthly strategy call. For businesses serious about owning their market.",
    includes: [
      "Everything in Growth System",
      "Ongoing conversion optimisation",
      "Advanced retention systems",
      "Monthly strategy call",
    ],
  },
];

export const Packages = () => (
  <section id="packages" data-testid="packages-section" className="bg-bone py-20 md:py-28 border-t border-sand/60">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="max-w-3xl">
        <Reveal>
          <p className="eyebrow text-emerald mb-5">The packages</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-ink">
            One System. <span className="italic font-light text-emerald">Three Ways to Start.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 text-ink/75 text-lg leading-relaxed max-w-prose">
            Every package is built around getting you found, booked, and remembered. We&rsquo;ll recommend the right one on your free audit.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {PACKAGES.map((p, i) => (
          <Reveal key={p.id} delay={i * 120}>
            <article
              data-testid={`package-card-${p.id}`}
              className={`relative card-lift h-full rounded-2xl p-7 md:p-9 ${
                p.popular
                  ? "bg-forest text-bone border border-swan-gold/60 shadow-[0_30px_60px_-25px_rgba(20,63,49,0.35)]"
                  : "bg-paper text-ink border border-sand"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-swan-gold px-3 py-1 text-[11px] font-semibold tracking-wide text-ink">
                  <Star size={12} fill="#1A1714" /> Most Popular
                </span>
              )}
              <p className={`eyebrow ${p.popular ? "text-swan-gold" : "text-emerald"}`}>{p.name}</p>
              <h3 className={`font-display text-3xl md:text-[2rem] mt-3 leading-snug ${p.popular ? "text-bone" : "text-ink"}`}>
                &ldquo;{p.quote}&rdquo;
              </h3>
              <p className={`mt-4 leading-relaxed ${p.popular ? "text-bone/85" : "text-ink/75"}`}>{p.body}</p>
              <ul className="mt-6 space-y-2.5">
                {p.includes.map((it) => (
                  <li key={it} className={`flex items-start gap-2.5 text-sm ${p.popular ? "text-bone/90" : "text-ink/80"}`}>
                    <Check size={16} className={p.popular ? "text-swan-gold mt-0.5" : "text-emerald mt-0.5"} />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                data-testid={`package-cta-${p.id}`}
                className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold w-full ${
                  p.popular ? "btn-gold" : "btn-ghost-dark"
                }`}
              >
                Get a Quote →
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Packages;
