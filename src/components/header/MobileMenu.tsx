// "use client";

// // components/header/MobileMenu.tsx
// //
// // ✅ Client boundary scoped to the mobile drawer only.
// // Desktop users never download or execute this code path's state logic.
// // The drawer state lives here — not in the global header — keeping rerenders local.

// import { useState, useCallback, memo } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, X } from "lucide-react";
// import { getCatogoriesWithImages } from "@/lib/utils";
// import { useProducts } from "../providers/ProductsProvider";

// const NAV_LINKS = [
//   { label: "Home", path: "/" },
//   { label: "Shop", path: "/shop/all" },
//   { label: "About", path: "/about-us" },
//   { label: "Contact", path: "/contact-us" },
// ] as const;

// export const MobileMenu = memo(function MobileMenu() {
//   const { categories } = useProducts();

//   const [isOpen, setIsOpen] = useState(false);
//   const close = useCallback(() => setIsOpen(false), []);
//   const toggle = useCallback(() => setIsOpen((prev) => !prev), []);
//   const categoriesWithImages = getCatogoriesWithImages(categories);

//   return (
//     <>
//       {/* Hamburger button — only renders on mobile (lg:hidden) */}
//       <button
//         className="p-2 lg:hidden"
//         onClick={toggle}
//         aria-label={isOpen ? "Close menu" : "Open menu"}
//         aria-expanded={isOpen}
//         aria-controls="mobile-nav"
//       >
//         {isOpen ? (
//           <X className="h-6 w-6" aria-hidden="true" />
//         ) : (
//           <Menu className="h-6 w-6" aria-hidden="true" />
//         )}
//       </button>

//       {/* Drawer */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             id="mobile-nav"
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.22, ease: "easeInOut" }}
//             className="fixed inset-x-0 top-20 border-t border-[#E8DCC4] bg-white lg:hidden"
//             role="navigation"
//             aria-label="Mobile navigation"
//           >
//             <div className="h-screen space-y-4 overflow-y-auto px-4 py-6">
//               {NAV_LINKS.map((item) => (
//                 <Link
//                   key={item.label}
//                   href={item.path}
//                   className="block py-2 font-semibold text-[#3E2723] hover:text-[#7A7D3F]"
//                   onClick={close}
//                 >
//                   {item.label}
//                 </Link>
//               ))}

//               {categoriesWithImages.length > 0 && (
//                 <div className="border-t border-[#E8DCC4] pt-2">
//                   <p className="mb-3 text-sm font-bold text-[#3E2723]">
//                     Categories
//                   </p>
//                   <div className="grid grid-cols-2 gap-3">
//                     {categoriesWithImages.map((category) => (
//                       <Link
//                         key={category.categoryUrl} // ✅ stable key
//                         href={`/shop/${category.categoryUrl.toLowerCase()}`}
//                         className="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-[#F5F5DC]"
//                         onClick={close}
//                       >
//                         <Image
//                           src={category.image}
//                           alt={category.category}
//                           width={30}
//                           height={30}
//                           sizes="30px" // ✅ prevent oversized srcset fetches
//                         />
//                         <span className="text-xs font-semibold text-[#3E2723]">
//                           {category.category}
//                         </span>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// });

"use client";

import { useState, useCallback, useEffect, memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { getCatogoriesWithImages } from "@/lib/utils";
import { useProducts } from "../providers/ProductsProvider";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Shop", path: "/shop/all" },
  { label: "About", path: "/about-us" },
  { label: "Contact", path: "/contact-us" },
] as const;

export const MobileMenu = memo(function MobileMenu() {
  const { categories } = useProducts();
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((p) => !p), []);
  const categoriesWithImages = getCatogoriesWithImages(categories);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <>
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/40 text-[#3E2723] shadow-sm transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A7D3F] sm:h-10 sm:w-10 lg:hidden"
        onClick={toggle}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
      >
        {isOpen ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Menu className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {/*
        Drawer is absolutely positioned against the glass pill (the nearest
        positioned ancestor), so it always matches the pill's width and
        floats just below it — no hard-coded top offsets.
      */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{ transformOrigin: "top center" }}
            className="scrollbar-hide absolute inset-x-0 top-full mt-3 max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-3xl border border-white/80 bg-[#fffbeb]/90 p-3 shadow-[0_24px_60px_-16px_rgba(62,39,35,0.4)] ring-1 ring-[#E8DCC4]/60 sm:p-4 lg:hidden"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.path}
                    onClick={close}
                    className="block rounded-2xl px-4 py-3 text-base font-semibold text-[#3E2723] transition-colors hover:bg-white/80 hover:text-[#7A3939] active:bg-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {/* Wishlist is hidden from the top bar on small phones */}
              <li className="sm:hidden">
                <Link
                  href="/wishlist"
                  onClick={close}
                  className="block rounded-2xl px-4 py-3 text-base font-semibold text-[#3E2723] transition-colors hover:bg-white/80 hover:text-[#7A3939]"
                >
                  Wishlist
                </Link>
              </li>
            </ul>

            {categoriesWithImages.length > 0 && (
              <div className="mt-3 border-t border-[#E8DCC4] pt-3">
                <p className="mb-2 px-2 text-sm font-bold text-[#3E2723]">
                  Shop by category
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {categoriesWithImages.map((category) => (
                    <Link
                      key={category.categoryUrl}
                      href={`/shop/${category.categoryUrl.toLowerCase()}`}
                      onClick={close}
                      className="flex items-center gap-2 rounded-2xl border border-white/70 bg-white/50 p-2 transition-colors hover:bg-white"
                    >
                      <Image
                        src={category.image}
                        alt={category.category}
                        width={32}
                        height={32}
                        sizes="32px"
                        className="rounded-lg"
                      />
                      <span className="text-xs font-semibold text-[#3E2723]">
                        {category.category}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});
