"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const links = ["Home", "About", "Contact"];

const linkHrefs: Record<string, string> = {
  Home: "/",
  About: "/about",
  Contact: "/contact",
};

const pillClass =
  "border border-[#fccf9a] text-[#fccf9a] px-[16px] py-[8px] rounded-[8px] " +
  "bg-[rgba(84,63,39,0.2)] text-[16px] tracking-[2.4px] uppercase " +
  "hover:bg-[rgba(252,207,154,0.15)] transition-colors text-center";

const desktopPillClass = pillClass;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Fade-in after mount so CSS transition fires on first open
  useEffect(() => {
    if (open) {
      // Tiny delay lets the element mount before opacity transitions in
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    } else {
      setVisible(false);
    }
  }, [open]);

  // Lock body scroll while overlay is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Persistent header bar — always on top */}
      <header
        className="fixed left-0 right-0 z-50 flex items-center justify-between px-4 md:px-16 py-5"
        style={{ top: "var(--bar-height, 0px)", transition: "top 0.3s ease" }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "100px",
            background: "linear-gradient(to bottom, var(--color-bg), transparent)",
            opacity: scrolled ? 1 : 0,
            transition: "opacity 0.4s ease",
            zIndex: -1,
            pointerEvents: "none",
          }}
        />
        <a href="/" className="relative z-[60] select-none">
          <Image
            src="/images/portfolio_logo.svg"
            alt="Tobias Heeringa"
            width={83}
            height={52}
            priority
            unoptimized
          />
        </a>

        {/* Desktop: pill links */}
        <nav className="hidden md:flex gap-4">
          {links.map((label) => (
            <a
              key={label}
              href={linkHrefs[label]}
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
              className={desktopPillClass}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Mobile: hamburger / close toggle — sits above overlay */}
        <button
          className="md:hidden text-[#fccf9a] p-2 text-2xl leading-none relative z-[60]"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? "✕" : "☰"}
        </button>
      </header>

      {/* Full-screen overlay — mobile only */}
      {open && (
        <div
          className="md:hidden fixed inset-0 z-[55] flex flex-col items-center justify-center gap-8"
          style={{
            background: "rgba(10, 10, 10, 0.97)",
            opacity: visible ? 1 : 0,
            transition: "opacity 0.25s ease",
          }}
        >
          {links.map((label) => (
            <a
              key={label}
              href={linkHrefs[label]}
              onClick={() => setOpen(false)}
              className="text-[#fccf9a] text-3xl font-light tracking-[3px] uppercase font-serif hover:opacity-70 transition-opacity"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
