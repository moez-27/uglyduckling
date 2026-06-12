import React, { useEffect } from "react";
import { Check, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import AuditForm from "@/components/AuditForm";
import { buildWhatsAppLink } from "@/lib/contact";

const FUDS = [
  "Free, no obligation",
  "30 minutes, once",
  "You keep the plan",
  "Reply within one business day",
];

export default function Contact() {
  useEffect(() => { document.title = "Free Growth Audit — Ugly Duckling Growth"; }, []);
  return (
    <main data-testid="contact-page" className="forest-bg grain text-bone pt-28 md:pt-36 pb-24 min-h-screen">
      <section className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-swan-gold">Free Growth Audit</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-bone mt-5">
              A clear plan in <span className="italic font-light" style={{ color: "#E6C679" }}>30 minutes</span>. Yours to keep.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-bone/85 text-lg leading-relaxed max-w-md">
              Answer five quick questions. We&rsquo;ll come back with a free audit of where your business is leaking customers and what to do about it. No pressure, no jargon, no obligation.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ul className="mt-7 space-y-2.5">
              {FUDS.map((f) => (
                <li key={f} className="flex items-center gap-2 text-bone/90 text-sm">
                  <Check size={16} className="text-swan-gold" /> {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-8">
              <a
                href={buildWhatsAppLink()}
                target="_blank" rel="noopener noreferrer"
                data-testid="contact-whatsapp"
                className="btn-ghost-light inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
              >
                <MessageCircle size={16} /> Prefer WhatsApp?
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={120}>
            <AuditForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
