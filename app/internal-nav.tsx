"use client";

import { useEffect, useRef, useState } from "react";
import Link from "./static-link";

const navigationItems = [
  { label: "Home", href: "/", key: "Home" },
  { label: "Research", href: "/research", key: "Research" },
  { label: "Teaching", href: "/teaching", key: "Teaching" },
  { label: "Educational Tools", href: "/tools", key: "Educational Tools" },
  { label: "Publications", href: "/publications", key: "Publications" },
  { label: "Service and Outreach", href: "/service", key: "Service & outreach" },
] as const;

const contactLinks = [
  { label: "Email", href: "mailto:sharearsaon@outlook.com", external: false },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=R4YwA5EAAAAJ&hl=en", external: true },
  { label: "GitHub", href: "https://github.com/sharears", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mdsharearsaon/", external: true },
  { label: "Twitter", href: "https://x.com/sharear_saon?s=11&t=6ZwlgSopy0pnPldGXmbaUA", external: true },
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
                {item.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
