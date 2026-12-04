// "use client";

// import { useState, useEffect, useRef } from "react";
// import { motion } from "framer-motion";

// interface Props {
//   children: React.ReactNode;
// }

// export function ScrollAwareHeader({ children }: Props) {
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     // ✅  Passive listener — never blocks scroll jank
//     const onScroll = () => setScrolled(window.scrollY > 20);

//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []); // ← empty dep array: runs once, never re-subscribes

//   return (
//     <motion.nav
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.35, ease: "easeOut" }}
//       className={`fixed top-0 z-30 w-full transition-[background-color,box-shadow] duration-300 ${
//         scrolled ? "bg-white/98 shadow-lg backdrop-blur-md" : "bg-[#fffbeb]"
//       }`}
//       role="navigation"
//       aria-label="Site header"
//     >
//       {/* children = server HTML — NOT re-rendered when `scrolled` changes */}
//       {children}
//     </motion.nav>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
}

/**
 * Floating glass shell.
 * - Outer <header> is full-width but click-through; its padding creates the
 *   horizontal + vertical breathing room.
 * - Inner pill is the actual glass surface, capped at max-w-7xl.
 * - `data-scrolled` lets server-rendered children react via Tailwind's
 *   `group-data-[scrolled=true]/header:` variant (no re-render needed).
 */
export function ScrollAwareHeader({ children }: Props) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8"
      aria-label="Site header"
    >
      <div
        data-scrolled={scrolled}
        className={`group/header pointer-events-auto relative mx-auto max-w-7xl rounded-3xl border backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow,border-color] duration-300 lg:rounded-full ${
          scrolled
            ? "border-white/70 bg-[#fffbeb]/70 shadow-[0_14px_40px_-10px_rgba(62,39,35,0.28),inset_0_1px_0_rgba(255,255,255,0.9)]"
            : "border-white/60 bg-[#fffbeb]/45 shadow-[0_8px_30px_-12px_rgba(62,39,35,0.18),inset_0_1px_0_rgba(255,255,255,0.9)]"
        }`}
      >
        {/* Glass sheen: light from top-left, faint olive tint bottom-right */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/60 via-white/5 to-[#7A7D3F]/15"
        />
        {/* children = server HTML — not re-rendered when `scrolled` changes */}
        <div className="relative">{children}</div>
      </div>
    </motion.header>
  );
}
