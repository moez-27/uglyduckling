import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/contact";

export const FloatingWhatsApp = () => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="floating-whatsapp"
      aria-label="Message us on WhatsApp"
      className={`hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 px-4 h-12 rounded-full text-sm font-semibold text-ink btn-gold animate-soft-pulse ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      } transition-all duration-500`}
    >
      <MessageCircle size={18} />
      Message us on WhatsApp
    </a>
  );
};

export default FloatingWhatsApp;
