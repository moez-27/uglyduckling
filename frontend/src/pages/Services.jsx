import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe2, Search, MapPin, Users, Database, Repeat, BarChart3 } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const SERVICES = [
  {
    id: "website",
    icon: Globe2,
    headline: "A Website That Works Like Your Best Salesperson — 24/7.",
    kills: "A slow, confusing or ugly site loses customers in 5 seconds.",
    includes: [
      "Custom premium design",
      "Mobile-first, fast load",
      "Lead-capture & contact forms",
      "Booking / reservation systems",
      "Online-ordering integration",
      "One clear CTA per section",
    ],
    result: "Every visitor guided toward one action — book, order, or enquire.",
  },
  {
    id: "seo",
    icon: Search,
    headline: "Be the First Name Locals See When They Search.",
    kills: "Not on page one = you don't exist.",
    includes: [
      "Keyword research",
      "On-page & technical SEO",
      "Location SEO",
      "Indexing & Search Console",
      "Meta titles & descriptions",
      "Schema markup",
    ],
    result: "The right people find you the moment they're ready to buy.",
  },
  {
    id: "gbp",
    icon: MapPin,
    headline: "Own the Map. Be the Obvious Choice on Google.",
    kills: "A weak profile sends customers to the competitor pinned above you.",
    includes: [
      "Profile optimisation",
      "Services & info",
      "Review strategy",
      "Local-search improvements",
      "Image optimisation",
    ],
    result: "Climb the Map Pack, collect reviews, become the default \u201cnear me\u201d pick.",
  },
  {
    id: "leads",
    icon: Users,
    headline: "Stop Renting Customers. Start Owning Them.",
    kills: "Customers trapped in third-party apps = no relationship, total dependence.",
    includes: [
      "Contact forms",
      "Email & phone capture",
      "Reservation enquiries",
      "Your own customer database",
    ],
    result: "A growing list of customers you control.",
  },
  {
    id: "crm",
    icon: Database,
    headline: "Finally See Every Customer and Every Opportunity in One Place.",
    kills: "Leads lost across notebooks, inboxes, and memory.",
    includes: [
      "CRM setup (HubSpot)",
      "Contact organisation",
      "Segmentation",
      "Pipeline",
      "Lead tracking",
    ],
    result: "Nothing falls through.",
  },
  {
    id: "retention",
    icon: Repeat,
    headline: "The Cheapest Customer to Win Is the One You Already Have.",
    kills: "Winning customers once and never bringing them back.",
    includes: [
      "Follow-up emails",
      "Promos",
      "Birthday campaigns",
      "Review-request flows",
      "Re-engagement campaigns",
    ],
    result: "First-timers become regulars who spend more.",
  },
  {
    id: "analytics",
    icon: BarChart3,
    headline: "Know Exactly What's Growing Your Business — in Plain English.",
    kills: "Marketing feels like a black hole.",
    includes: [
      "Traffic",
      "Leads",
      "Reservations",
      "Rankings",
      "Customer growth — one simple monthly report",
    ],
    result: "Clear proof and a clear next move every month.",
  },
];

export default function Services() {
  useEffect(() => { document.title = "Services — Ugly Duckling Growth"; }, []);
  return (
    <main data-testid="services-page" className="bg-bone pt-28 md:pt-36 pb-20">
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-emerald mb-5">Services</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-ink max-w-4xl">
            One System. <span className="italic font-light text-emerald">Seven Working Parts.</span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-ink/75 text-lg leading-relaxed max-w-2xl">
            Every service below is built to do one thing — make your business the obvious choice in your suburb. Use any piece on its own, or let us run the whole loop for you.
          </p>
        </Reveal>

        <div className="mt-16 space-y-6">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.id} delay={i * 70}>
                <article
                  id={s.id}
                  data-testid={`service-${s.id}`}
                  className="card-lift rounded-3xl bg-paper border border-sand p-7 md:p-10 grid gap-8 md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald/10 text-emerald">
                      <Icon size={22} strokeWidth={1.6} />
                    </div>
                    <h2 className="font-display text-2xl md:text-[1.85rem] text-ink mt-5 leading-snug">{s.headline}</h2>
                    <p className="mt-4 text-ink/70 text-sm leading-relaxed">
                      <span className="font-semibold text-ink/85">Kills:</span> {s.kills}
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    <p className="eyebrow text-emerald">What&rsquo;s included</p>
                    <ul className="mt-3 grid gap-1.5 text-ink/80 text-sm">
                      {s.includes.map((it) => (
                        <li key={it} className="flex items-start gap-2">
                          <span className="dot mt-2" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:col-span-3 md:border-l md:border-sand md:pl-6">
                    <p className="eyebrow text-emerald">Result</p>
                    <p className="mt-3 text-ink leading-relaxed">{s.result}</p>
                    <Link
                      to="/contact"
                      data-testid={`service-cta-${s.id}`}
                      className="btn-gold mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                    >
                      Free Audit <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
