import React from "react";
import { Link } from "react-router-dom";
import { SwanBadge } from "@/components/brand/SwanBadge";
import { CONTACT, buildWhatsAppLink } from "@/lib/contact";

const COL = (title, links) => (
  <div>
    <p className="eyebrow text-stone mb-4">{title}</p>
    <ul className="space-y-2">
      {links.map((l) => (
        <li key={l.label}>
          {l.to ? (
            <Link to={l.to} className="text-bone/80 hover:text-swan-gold text-sm transition-colors" data-testid={`footer-${l.label.toLowerCase().replace(/\s+/g, "-")}`}>
              {l.label}
            </Link>
          ) : (
            <a href={l.href} className="text-bone/80 hover:text-swan-gold text-sm transition-colors" data-testid={`footer-${l.label.toLowerCase().replace(/\s+/g, "-")}`}>
              {l.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  </div>
);

export const Footer = () => (
  <footer data-testid="site-footer" className="forest-bg text-bone">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
      <div className="grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <SwanBadge size={40} />
            <span className="font-display text-xl">Ugly Duckling Growth</span>
          </div>
          <p className="font-display text-2xl mt-5 max-w-md leading-snug">
            From Hidden Gem to Local Favourite.
          </p>
          <p className="text-bone/70 text-sm mt-3 max-w-md leading-relaxed">
            Done-for-you growth systems for local businesses. We build the website, Google presence, and follow-up that fills your calendar — so you can stay focused on your craft.
          </p>
        </div>

        {COL("Services", [
          { to: "/services#website", label: "Website Design" },
          { to: "/services#seo", label: "Local SEO" },
          { to: "/services#gbp", label: "Google Business Profile" },
          { to: "/services#leads", label: "Lead Generation" },
          { to: "/services#crm", label: "CRM (HubSpot)" },
          { to: "/services#retention", label: "Customer Retention" },
          { to: "/services#analytics", label: "Analytics & Reporting" },
        ])}

        {COL("Company", [
          { to: "/about", label: "About" },
          { to: "/contact", label: "Free Audit" },
          { href: buildWhatsAppLink(), label: "WhatsApp" },
          { href: `mailto:${CONTACT.email}`, label: "Email" },
        ])}
      </div>

      <div className="mt-14 pt-6 border-t border-bone/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <p className="text-bone/60 text-xs">© {new Date().getFullYear()} Ugly Duckling Growth. You own everything we build.</p>
        <p className="text-bone/55 text-xs">
          Agencies: I take on white-label growth builds. Partner enquiries →{" "}
          <a
            data-testid="footer-partner-link"
            className="underline decoration-swan-gold/60 hover:text-swan-gold"
            href={`mailto:${CONTACT.email}?subject=White-label%20partner%20enquiry`}
          >
            get in touch
          </a>.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
