import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const FoundingClient = () => (
  <section id="founding-client" data-testid="founding-client-section" className="emerald-bg grain text-bone py-20 md:py-28">
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <div className="grid gap-10 md:grid-cols-12 items-center">
        <div className="md:col-span-7">
          <Reveal>
            <p className="eyebrow text-swan-gold">Founding clients</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display text-3xl md:text-5xl leading-[1.05] mt-4">
              Be One of Our First — at a{" "}
              <span className="italic font-light" style={{ color: "#E6C679" }}>Founder&rsquo;s Rate</span>.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-bone/85 text-lg leading-relaxed max-w-prose">
              We&rsquo;re taking on a small number of founding clients at a reduced rate, in exchange for honest feedback and permission to share your results. Full attention, lower price, and you help shape what we build. A few spots this month.
            </p>
          </Reveal>
        </div>
        <div className="md:col-span-5 md:justify-self-end w-full md:w-auto">
          <Reveal delay={220}>
            <Link
              to="/contact"
              data-testid="founding-client-cta"
              className="btn-gold inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold"
            >
              Claim a Founding Spot <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-4 text-bone/65 text-xs">Limited spots. We&rsquo;ll only take on what we can do brilliantly.</p>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

export default FoundingClient;
