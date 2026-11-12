"use client";
import { motion, MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";

// Fades each page in on arrival. There's deliberately no exit animation: with
// client-side navigation the App Router swaps in the new page's content before
// an exit could run, so the new page would fade out and then back in.
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    // reducedMotion="user" drops movement (keeps fades) for visitors who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
