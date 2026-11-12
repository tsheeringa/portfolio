"use client";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";

// Fades each page in on arrival (the "page-enter" animation in globals.css).
// It's plain CSS rather than framer-motion so the page can paint as soon as the
// HTML and CSS arrive, instead of staying invisible until JavaScript has loaded.
// Keying on the pathname remounts the wrapper, so the fade replays on every
// client-side navigation. There's deliberately no exit animation: the App Router
// swaps in the new page before an exit could run.
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    // reducedMotion="user" drops framer-motion movement (keeps fades) for visitors who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <div key={pathname} className="page-enter">
        {children}
      </div>
    </MotionConfig>
  );
}
