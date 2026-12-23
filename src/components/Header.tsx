"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#story", label: "Our Story" },
  { href: "#how-it-works", label: "How It Works" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <Image src="/logo-mark.png" alt="" width={148} height={38} priority />
          <span className="brand-text">
            <span className="brand-name">Stonebridge</span>
            <span className="brand-sub">AI Solutions</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="btn btn-brass" href="#contact">
            Book a Call
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`nav-mobile ${open ? "is-open" : ""}`} hidden={!open}>
        <nav aria-label="Mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-brass" href="#contact" onClick={() => setOpen(false)}>
            Get in Touch
          </a>
        </nav>
      </div>
    </header>
  );
}
