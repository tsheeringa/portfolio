"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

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
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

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

  // Keyboard support while the overlay is open: move focus into the menu,
  // close on Escape (returning focus to the toggle) and keep Tab inside it.
  useEffect(() => {
    if (!open) return;
    const links = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a") ?? []);
    links()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = [toggleRef.current, ...links()].filter(Boolean) as HTMLElement[];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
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
        // transform rather than top so the slide is GPU-composited (smoother, no layout work)
        style={{ top: 0, transform: "translateY(var(--bar-height, 0px))", transition: "transform 0.3s ease" }}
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
        <Link href="/" className="relative z-[60] select-none">
          <Image
            src="/images/portfolio_logo.svg"
            alt="Tobias Heeringa"
            width={83}
            height={52}
            priority
            unoptimized
          />
        </Link>

        {/* Desktop: pill links */}
        <nav aria-label="Main" className="hidden md:flex gap-4">
          {links.map((label) => (
            <Link
              key={label}
              href={linkHrefs[label]}
              aria-current={pathname === linkHrefs[label] ? "page" : undefined}
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
              className={desktopPillClass}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Mobile: hamburger / close toggle — sits above overlay */}
        <button
          ref={toggleRef}
          className="md:hidden text-[#fccf9a] p-2 text-2xl leading-none relative z-[60]"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
        </button>
      </header>

      {/* Full-screen overlay — mobile only */}
      {open && (
        <nav
          id="mobile-menu"
          ref={menuRef}
          aria-label="Main"
          className="md:hidden fixed inset-0 z-[55] flex flex-col items-center justify-center gap-8"
          style={{
            background: "rgba(10, 10, 10, 0.97)",
            opacity: visible ? 1 : 0,
            transition: "opacity 0.25s ease",
          }}
        >
          {links.map((label) => (
            <Link
              key={label}
              href={linkHrefs[label]}
              aria-current={pathname === linkHrefs[label] ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="text-[#fccf9a] text-3xl font-light tracking-[3px] uppercase font-serif hover:opacity-70 transition-opacity"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
