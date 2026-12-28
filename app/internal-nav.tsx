"use client";

import { useEffect, useRef, useState } from "react";
import Link from "./static-link";
import { contactLinks, ContactIcon } from "./contact-links";

const navigationItems = [
  { label: "Home", href: "/", key: "Home" },
  { label: "Research", href: "/research", key: "Research" },
  { label: "Teaching", href: "/teaching", key: "Teaching" },
  { label: "Educational Tools", href: "/tools", key: "Educational Tools" },
  { label: "Publications", href: "/publications", key: "Publications" },
  { label: "Service and Outreach", href: "/service", key: "Service & outreach" },
] as const;



type InternalNavProps = {
  current?: (typeof navigationItems)[number]["key"];
};

export default function InternalNav({ current }: InternalNavProps) {
  const [connectOpen, setConnectOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const connectRef = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!connectOpen && !mobileOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setConnectOpen(false);
        setMobileOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (connectOpen) connectRef.current?.focus();
        else if (mobileOpen) mobileRef.current?.focus();
        setConnectOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [connectOpen, mobileOpen]);

  return (
    <nav className="nav pageNav portfolioNav" aria-label="Portfolio navigation" ref={navRef}>
      <div className="portfolioNavInner">
        <button className="portfolioMobileToggle" ref={mobileRef} type="button"
          aria-expanded={mobileOpen} aria-controls="portfolio-navigation-links"
          onClick={() => { setMobileOpen(!mobileOpen); setConnectOpen(false); }}>
          <span aria-hidden="true">☰</span> Menu
        </button>
        <div className={`portfolioNavLinks${mobileOpen ? " isOpen" : ""}`} id="portfolio-navigation-links">
          {navigationItems.map((item) => (
            <Link
              key={item.key}
              className={item.key === current ? "isCurrent" : undefined}
              href={item.href}
              prefetch={true}
              aria-current={item.key === current ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="portfolioConnect">
          <button className="portfolioConnectToggle" ref={connectRef} type="button"
            aria-expanded={connectOpen} aria-controls="portfolio-connect-links"
            onClick={() => { setConnectOpen(!connectOpen); setMobileOpen(false); }}>
            Connect <span aria-hidden="true" className="connectChevron">⌄</span>
          </button>
          <div className="portfolioConnectMenu" id="portfolio-connect-links" hidden={!connectOpen}>
            {contactLinks.map((item) => (
              <a key={item.label} href={item.href} target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined} onClick={() => setConnectOpen(false)}>
                <ContactIcon label={item.label} />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
