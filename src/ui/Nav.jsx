import React, { useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, MagnifyingGlass, Moon, Sun } from "@phosphor-icons/react";

const SECTIONS = [
  { id: "apps", label: "Work" },
  { id: "career", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
];

export default function Nav({ theme, onToggleTheme, onSearch }) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Highlights the link for the section in view. Gives the reader a "you are here" signal.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", ...SECTIONS.map(({ id }) => id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="brand" aria-label="Víctor Asenjo, back to top">
          <svg width="48" height="32" viewBox="0 0 48 32" fill="currentColor" aria-hidden="true">
            <path d="M0 3h7l7 17L21 3h7L17 29h-6zM20 29 31 3h6l11 26h-7l-7-17-7 17z"/>
          </svg>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? "is-active" : ""} aria-current={active === s.id ? "true" : undefined}>
              {s.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={onSearch} aria-label="Open command palette" title="Search (Ctrl or Cmd + K)">
            <MagnifyingGlass size={19} weight="bold" />
          </button>
          <a className="nav-contact" href="#contact">Contact <ArrowUpRight size={15} weight="bold" /></a>
          <button className="icon-btn theme-btn" onClick={onToggleTheme} aria-label="Switch between light and dark theme">
            <Sun size={18} weight="bold" className="ico-sun" aria-hidden="true" />
            <Moon size={18} weight="bold" className="ico-moon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
