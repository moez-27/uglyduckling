import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/contact";

export const StickyMobileBar = () => (
  <div
    data-testid="mobile-sticky-bar"
    className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-bone/95 backdrop-blur border-t border-sand safe-bottom"
  >
    <div className="grid grid-cols-2 gap-2 px-3 py-3">
      <Link
        to="/contact"
        data-testid="mobile-cta-free-audit"
        className="btn-gold rounded-full h-11 inline-flex items-center justify-center text-sm font-semibold"
      >
        Free Audit
      </Link>
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="mobile-cta-whatsapp"
        className="rounded-full h-11 inline-flex items-center justify-center gap-2 text-sm font-semibold border border-ink/15 text-ink bg-paper"
      >
        <MessageCircle size={16} /> WhatsApp
      </a>
    </div>
  </div>
);

export default StickyMobileBar;
