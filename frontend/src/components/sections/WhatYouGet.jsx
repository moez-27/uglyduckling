import React from "react";
import { Link } from "react-router-dom";
import { Search, Globe2, Users, Repeat, LineChart, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const CARDS = [
  {
    icon: Search,
    title: "Get Found First",
    body: "Show up at the top of Google and Maps when locals search, so the next customer finds you, not them.",
  },
  {
    icon: Globe2,
    title: "A Website That Sells While You Sleep",
    body: "Fast, beautiful, and engineered to turn visitors into enquiries, bookings, and orders.",
  },
  {
    icon: Users,
    title: "Stop Renting Your Customers",
    body: "Capture every lead's details so you own the relationship — no more relying on apps that take a cut.",
  },
  {
    icon: Repeat,
    title: "Turn First-Timers Into Regulars",
    body: "Automatic follow-ups, offers, and reminders that bring customers back without you remembering to.",
  },
  {
    icon: LineChart,
    title: "Know Exactly What's Working",
    body: "Simple monthly reports showing enquiries, bookings, and growth in plain English.",
  },
];

export const WhatYouGet = () => (
  <section id="what-you-get" data-testid="what-you-get-section" className="bg-bone py-20 md:py-28 border-t border-sand/60">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="max-w-3xl">
        <Reveal>
          <p className="eyebrow text-emerald mb-5">What you get</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-ink">
            Everything That Turns Browsers Into{" "}
            <span className="italic font-light text-emerald">Bookings</span> — Built and Run For You.
          </h2>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c, i) => {
          const Icon = c.icon;
          return (
            <Reveal key={c.title} delay={i * 90} className={i === 0 ? "lg:col-span-2" : ""}>
              <article
                data-testid={`benefit-card-${i}`}
                className={`card-lift h-full rounded-2xl bg-paper border border-sand p-7 md:p-8 ${i === 0 ? "lg:p-10" : ""}`}
              >
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-emerald/10 text-emerald">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <h3 className={`font-display text-2xl ${i === 0 ? "md:text-[1.85rem]" : ""} text-ink leading-snug mt-6`}>
                  {c.title}
                </h3>
                <p className="mt-3 text-ink/75 leading-relaxed">{c.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <Reveal delay={120}>
          <Link
            to="/#how-it-works"
            data-testid="cta-see-how-it-works"
            onClick={(e) => {
              const el = document.getElementById("how-it-works");
              if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth" }); }
            }}
            className="inline-flex items-center gap-2 text-ink underline decoration-swan-gold underline-offset-4 hover:text-emerald transition-colors"
          >
            See How It Works <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </div>
  </section>
);

export default WhatYouGet;
