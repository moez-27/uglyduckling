import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";

const ITEMS = [
  {
    q: "I'm too busy to manage this.",
    a: "You don't manage anything. It's done-for-you. We need about 30 minutes of your time, once.",
  },
  {
    q: "I've been burned by an agency before.",
    a: "No lock-in contracts. You own everything. Leave any time and keep it all.",
  },
  {
    q: "Will this work for my type of business?",
    a: "We build for cafés, clinics, gyms, salons, trades and retail. The free audit tells you exactly what it'll do for yours.",
  },
  {
    q: "How much does it cost?",
    a: "Most clients invest between $999 and $4,500 depending on the package. The free audit gives you exact numbers, no pressure.",
  },
  {
    q: "What if I already have a website?",
    a: "Then the audit shows you exactly where it's leaking customers and what to fix first.",
  },
];

export const FAQ = () => (
  <section id="faq" data-testid="faq-section" className="bg-bone py-20 md:py-28">
    <div className="mx-auto max-w-3xl px-5 sm:px-8">
      <Reveal>
        <p className="eyebrow text-emerald mb-5">Honest answers</p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-ink">
          Questions, <span className="italic font-light text-emerald">answered.</span>
        </h2>
      </Reveal>

      <Reveal delay={140}>
        <Accordion type="single" collapsible defaultValue="item-0" className="mt-10 divide-y divide-sand border-y border-sand">
          {ITEMS.map((it, i) => (
            <AccordionItem key={it.q} value={`item-${i}`} data-testid={`faq-item-${i}`} className="border-0">
              <AccordionTrigger className="text-left text-base md:text-lg font-medium text-ink py-5 hover:no-underline hover:text-emerald">
                {it.q}
              </AccordionTrigger>
              <AccordionContent className="text-ink/75 text-base leading-relaxed pb-6">
                {it.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);

export default FAQ;
