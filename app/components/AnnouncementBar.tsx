"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const BAR_HEIGHT = 36;
const SESSION_KEY = "announcement-dismissed";
// Hide the bar as soon as scrolling starts, in step with the nav's dark fade
// (Nav shows it at scrollY > 0); otherwise the translucent bar sits over the fade.
const SCROLL_THRESHOLD = 1;
// The bar only shows on these pages; everywhere else the nav sits at the top.
const BAR_PATHS = ["/", "/about"];
// Off while the "How I built this" article is being rewritten. Set to true to bring it back.
const ENABLED = false;

export default function AnnouncementBar() {
  const pathname = usePathname();
  const onBarPage = ENABLED && BAR_PATHS.includes(pathname);
  const [dismissed, setDismissed] = useState(true);
  const [visible, setVisible] = useState(false);
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const isDismissed = sessionStorage.getItem(SESSION_KEY) === "true";
    if (!isDismissed) {
      setDismissed(false);
      requestAnimationFrame(() => setVisible(true));
    }
  }, []);

  // Pages without the bar: make sure the nav isn't pushed down (e.g. after leaving Home)
  useEffect(() => {
    if (!onBarPage) document.documentElement.style.setProperty("--bar-height", "0px");
  }, [onBarPage]);

  useEffect(() => {
    if (dismissed || !onBarPage) return;

    // Follow the current scroll position rather than forcing the page to the
    // top, so Back restores where the visitor was (e.g. the case study list).
    const onScroll = () => {
      const past = window.scrollY >= SCROLL_THRESHOLD;
      setScrolledPast(past);
      document.documentElement.style.setProperty(
        "--bar-height",
        past ? "0px" : `${BAR_HEIGHT}px`
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed, onBarPage]);

  const handleDismiss = () => {
    sessionStorage.setItem(SESSION_KEY, "true");
    setVisible(false);
    document.documentElement.style.setProperty("--bar-height", "0px");
    setTimeout(() => setDismissed(true), 300);
  };

  if (dismissed || !onBarPage) return null;

  return (
    <div
      aria-label="Site announcement"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        height: `${BAR_HEIGHT}px`,
        transform: visible && !scrolledPast ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.3s ease",
        background: "rgba(252, 207, 154, 0.07)",
        borderBottom: "1px solid rgba(252, 207, 154, 0.2)",
        display: "flex",
        alignItems: "center",
      }}
      className="px-[8px] md:px-[16px]"
    >
      <p
        className="flex-1 text-center"
        style={{
          fontFamily: "var(--font-overused-grotesk)",
          fontSize: "12px",
          letterSpacing: "0.5px",
          color: "#fccf9a",
        }}
      >
        Human designed &amp; AI deployed |{" "}
        <Link
          href="/how-i-built-this"
          className="hover:underline underline-offset-[3px]"
          // Padding with matching negative margin enlarges the tap area without moving the text
          style={{ color: "#fccf9a", display: "inline-block", padding: "4px 2px", margin: "-4px -2px" }}
        >
          How I created my portfolio →
        </Link>
      </p>

      <button
        onClick={handleDismiss}
        aria-label="Dismiss announcement"
        style={{
          color: "rgba(252, 207, 154, 0.6)",
          fontSize: "18px",
          lineHeight: 1,
          background: "none",
          border: "none",
          cursor: "pointer",
          width: "28px",
          height: "28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
          flexShrink: 0,
          transition: "color 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#fccf9a")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(252, 207, 154, 0.6)")}
      >
        ×
      </button>
    </div>
  );
}
