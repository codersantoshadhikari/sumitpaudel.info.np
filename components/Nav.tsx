"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav__inner">
        <a href="#home" className="brand" aria-label={`${site.name} — Home`}>
          <span className="brand__mark">AP</span>
          <span className="brand__text">
            <span className="brand__name">{site.name}</span>
            <span className="brand__role">Software Engineer</span>
          </span>
        </a>

        <nav
          className={`nav__links${open ? " is-open" : ""}`}
          id="navLinks"
          aria-label="Main navigation"
        >
          {navLinks.map((l) => (
            <a key={l.href} className="nav__link" href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a className="nav__cta" href="#contact" onClick={close}>
            Let&apos;s Connect
          </a>
        </nav>

        <button
          className={`nav__toggle${open ? " is-open" : ""}`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
