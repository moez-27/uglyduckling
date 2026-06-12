import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SwanBadge } from "@/components/brand/SwanBadge";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Free Audit" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onDarkHero = pathname === "/" && !scrolled;
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bone/85 backdrop-blur-md border-b border-sand"
          : onDarkHero
          ? "bg-transparent"
          : "bg-bone/70 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className={`mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between transition-all duration-300 ${scrolled ? "h-14" : "h-20"}`}>
        <Link to="/" className="flex items-center gap-3" data-testid="header-logo-link">
          <SwanBadge size={scrolled ? 32 : 38} />
          <span className={`font-display ${scrolled ? "text-base" : "text-lg"} font-medium ${onDarkHero ? "text-bone" : "text-ink"}`}>
            Ugly Duckling Growth
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {NAV.slice(0, 3).map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              data-testid={`nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-colors ${onDarkHero ? "text-bone/85 hover:text-swan-gold" : "text-ink/80 hover:text-ink"} ${isActive ? "text-swan-gold" : ""}`
              }
            >
              {n.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            data-testid="header-cta-audit"
            className="btn-gold inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Get My Free Growth Audit →
          </Link>
        </nav>

        <button
          aria-label="Open menu"
          data-testid="mobile-menu-toggle"
          className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border ${onDarkHero ? "border-bone/30 text-bone" : "border-sand text-ink"}`}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-bone border-t border-sand">
          <div className="px-5 py-5 space-y-3">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                onClick={closeMenu}
                data-testid={`mobile-nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={({ isActive }) =>
                  `block py-2 text-base font-medium ${isActive ? "text-swan-gold" : "text-ink"}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={closeMenu}
              data-testid="mobile-cta-audit"
              className="btn-gold mt-2 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold"
            >
              Get My Free Growth Audit →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
