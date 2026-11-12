"use client";
import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";

// Fades each page in when navigating between pages (the "page-enter" animation
// in globals.css). The first page load deliberately doesn't fade: Chrome holds
// the first frame until something visible has painted, so starting the page at
// (near-)zero opacity left phones on a white screen for ~2s and delayed LCP.
// Keying on the pathname remounts the wrapper, so the fade replays on every
// client-side navigation. There's no exit animation: the App Router swaps in
// the new page before an exit could run.
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Track whether we've navigated since the first load (updated during render,
  // React's pattern for adjusting state when a value changes)
  const [route, setRoute] = useState({ pathname, navigated: false });
  if (route.pathname !== pathname) setRoute({ pathname, navigated: true });

  return (
    // reducedMotion="user" drops framer-motion movement (keeps fades) for visitors who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <div key={pathname} className={route.navigated ? "page-enter" : undefined}>
        {children}
      </div>
    </MotionConfig>
  );
}
