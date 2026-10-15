"use client";

import { useEffect, useState } from "react";

const BAR_HEIGHT = 36;
const SESSION_KEY = "announcement-dismissed";
// Hide the bar as soon as scrolling starts, in step with the nav's dark fade
// (Nav shows it at scrollY > 0); otherwise the translucent bar sits over the fade.
const SCROLL_THRESHOLD = 1;

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(true);
  const [visible, setVisible] = useState(false);
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const isDismissed = sessionStorage.getItem(SESSION_KEY) === "true";
    if (!isDismissed) {
      // Reset scroll to top so the bar is always visible on fresh load
      window.scrollTo(0, 0);

      setDismissed(false);
      setScrolledPast(false);
      document.documentElement.style.setProperty("--bar-height", `${BAR_HEIGHT}px`);
      requestAnimationFrame(() => setVisible(true));
    }
  }, []);

  useEffect(() => {
    if (dismissed) return;

    const onScroll = () => {
      const past = window.scrollY >= SCROLL_THRESHOLD;
      setScrolledPast(past);
      document.documentElement.style.setProperty(
        "--bar-height",
        past ? "0px" : `${BAR_HEIGHT}px`
      );
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  const handleDismiss = () => {
    sessionStorage.setItem(SESSION_KEY, "true");
    setVisible(false);
    document.documentElement.style.setProperty("--bar-height", "0px");
    setTimeout(() => setDismissed(true), 300);
  };

  if (dismissed) return null;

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
        paddingLeft: "1rem",
        paddingRight: "1rem",
      }}
    >
      <p
        className="flex-1 text-center"
        style={{
          fontFamily: "var(--font-overused-grotesk)",
          fontSize: "12px",
          letterSpacing: "0.5px",
          color: "rgba(252, 207, 154, 0.85)",
        }}
      >
        This portfolio was designed by me and built using Claude —{" "}
        <a
          href="/how-i-built-this"
          style={{ color: "#fccf9a", textDecoration: "underline", textUnderlineOffset: "3px" }}
        >
          see how →
        </a>
      </p>

      <button
        onClick={handleDismiss}
        aria-label="Dismiss announcement"
        style={{
          color: "rgba(252, 207, 154, 0.4)",
          fontSize: "18px",
          lineHeight: 1,
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "4px",
          flexShrink: 0,
          transition: "color 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#fccf9a")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(252, 207, 154, 0.4)")}
      >
        ×
      </button>
    </div>
  );
}
