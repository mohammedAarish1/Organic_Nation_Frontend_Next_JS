// "use client";

// import React, { useState, useEffect, useCallback, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Image from "next/image";
// import { redirect } from "next/navigation";

// interface BannerData {
//   image?: string;
//   src?: string;
//   title?: string;
//   redirectionUrl?: string;
//   [key: string]: unknown;
// }

// interface BannerImageProps {
//   banner: BannerData | string;
//   index: number;
//   onClick: (banner: BannerData | string, index: number) => void;
// }

// interface DotsIndicatorProps {
//   banners: (BannerData | string)[];
//   currentIndex: number;
//   onDotClick: (index: number) => void;
// }

// interface ProgressBarProps {
//   currentIndex: number;
//   autoSlideInterval: number;
//   isPaused: boolean;
// }

// interface BannerSliderProps {
//   banners?: (BannerData | string)[];
//   autoSlideInterval?: number;
//   onBannerClick?: (banner: BannerData | string, index: number) => void;
//   isLoading?: boolean;
// }

// // Memoized loading skeleton component
// // const LoadingSkeleton = React.memo(() => (
// //   <div className="relative w-full bg-gray-200 animate-pulse overflow-hidden rounded-lg mt-20">
// //     <div className="w-full bg-gray-300" style={{ aspectRatio: '1519/600' }}>
// //       <div className="absolute inset-0 flex items-center justify-center">
// //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-500" />
// //       </div>
// //     </div>
// //   </div>
// // ));
// // LoadingSkeleton.displayName = 'LoadingSkeleton';

// // Memoized banner image component
// const BannerImage = React.memo<BannerImageProps>(
//   ({ banner, index, onClick }) => {
//     const imageSrc = (banner["image"] as string) || "";
//     return (
//       <motion.div
//         key={index}
//         initial={{ opacity: 0, x: 300 }}
//         animate={{ opacity: 1, x: 0 }}
//         exit={{ opacity: 0, x: -300 }}
//         transition={{ duration: 0.5, ease: [0.4, 0.0, 0.2, 1] }}
//         className="absolute inset-0 cursor-pointer"
//         onClick={() => onClick(banner, index)}
//       >
//         <Image
//           src={imageSrc}
//           alt={"banner-image"}
//           fill
//           draggable={false}
//           loading="lazy"
//           className="object-cover"
//           sizes="100vw"
//         />
//       </motion.div>
//     );
//   },
// );
// BannerImage.displayName = "BannerImage";

// // Memoized dots indicator component
// const DotsIndicator = React.memo<DotsIndicatorProps>(
//   ({ banners, currentIndex, onDotClick }) => (
//     <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 transform space-x-2">
//       {banners.map((_, index) => (
//         <button
//           key={index}
//           onClick={() => onDotClick(index)}
//           className={`h-2 w-2 rounded-full transition-all duration-200 md:h-3 md:w-3 ${
//             index === currentIndex
//               ? "scale-110 bg-white"
//               : "bg-opacity-50 hover:bg-opacity-75 bg-white"
//           }`}
//           aria-label={`Go to banner ${index + 1}`}
//         />
//       ))}
//     </div>
//   ),
// );
// DotsIndicator.displayName = "DotsIndicator";

// // Memoized progress bar component
// const ProgressBar = React.memo<ProgressBarProps>(
//   ({ currentIndex, autoSlideInterval, isPaused }) => {
//     if (isPaused) return null;

//     return (
//       <div className="bg-opacity-20 absolute bottom-0 left-0 h-1 w-full bg-black">
//         <motion.div
//           className="h-full bg-white"
//           initial={{ width: "0%" }}
//           animate={{ width: "100%" }}
//           transition={{
//             duration: autoSlideInterval / 1000,
//             ease: "linear",
//           }}
//           key={currentIndex}
//         />
//       </div>
//     );
//   },
// );
// ProgressBar.displayName = "ProgressBar";

// const BannerSlider: React.FC<BannerSliderProps> = ({
//   banners = [],
//   autoSlideInterval = 5000,
//   onBannerClick = () => {},
//   // isLoading = false,
// }) => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);

//   // Memoize next slide function
//   const nextSlide = useCallback(() => {
//     if (banners.length === 0) return;
//     setCurrentIndex((prevIndex) =>
//       prevIndex === banners.length - 1 ? 0 : prevIndex + 1,
//     );
//   }, [banners.length]);

//   // Auto slide effect - only when needed
//   useEffect(() => {
//     if (isPaused || banners.length <= 1) return;

//     const interval = setInterval(nextSlide, autoSlideInterval);
//     return () => clearInterval(interval);
//   }, [nextSlide, autoSlideInterval, isPaused, banners.length]);

//   // Memoized handlers
//   const goToSlide = useCallback((index: number) => {
//     setCurrentIndex(index);
//   }, []);

//   const handleBannerClick = useCallback(
//     (banner: BannerData | string, index: number) => {
//       onBannerClick(banner, index);
//     },
//     [onBannerClick],
//   );

//   const handleMouseEnter = useCallback(() => setIsPaused(true), []);
//   const handleMouseLeave = useCallback(() => setIsPaused(false), []);

//   // Early returns for edge cases
//   // if (isLoading) return <LoadingSkeleton />;

//   if (!banners?.length) {
//     return (
//       <div
//         className="flex w-full items-center justify-center rounded-lg bg-gray-100 text-gray-500"
//         style={{ aspectRatio: "1519/600" }}
//       >
//         No banners available
//       </div>
//     );
//   }

//   const showMultipleControls = banners.length > 1;
//   const currentBanner = banners[currentIndex];

//   return (
//     <div
//       className="group relative mt-20 w-full overflow-hidden"
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//       style={{ aspectRatio: "1519/600" }}
//     >
//       {/* Main slider container */}
//       <div className="relative h-full w-full">
//         <AnimatePresence mode="wait">
//           <BannerImage
//             banner={currentBanner}
//             index={currentIndex}
//             onClick={handleBannerClick}
//           />
//         </AnimatePresence>
//       </div>

//       {/* Controls - only render when needed */}
//       {showMultipleControls && (
//         <>
//           <DotsIndicator
//             banners={banners}
//             currentIndex={currentIndex}
//             onDotClick={goToSlide}
//           />
//           <ProgressBar
//             currentIndex={currentIndex}
//             autoSlideInterval={autoSlideInterval}
//             isPaused={isPaused}
//           />
//         </>
//       )}
//     </div>
//   );
// };

// const BannerSection = ({ banners }) => {
//   // Memoized banner click handler
//   const handleBannerClick = useCallback((banner: BannerData | string) => {
//     const redirectionUrl =
//       typeof banner === "string" ? undefined : banner.redirectionUrl;
//     if (!redirectionUrl) return;

//     const redirectUrl = `/shop/${redirectionUrl.toLowerCase()}`;
//     // router.push(redirectUrl);
//     redirect(redirectUrl);
//   }, []);

//   // Memoized props
//   const bannerProps = useMemo(
//     () => ({
//       banners,
//       // isLoading,
//       onBannerClick: handleBannerClick,
//       autoSlideInterval: 4000,
//     }),
//     [banners, handleBannerClick],
//   );

//   return <BannerSlider {...bannerProps} />;
// };

// export default BannerSection;

// "use client";

// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import Image, { getImageProps } from "next/image";
// import Link from "next/link";

// /* -------------------------------------------------------------------------- */
// /*                                    Types                                   */
// /* -------------------------------------------------------------------------- */

// export interface BannerImage {
//   type: "mobile" | "desktop";
//   url: string;
//   redirect?: string;
// }

// export interface Banner {
//   id: string;
//   title?: string;
//   description?: string;
//   images: BannerImage[];
// }

// interface BannerSectionProps {
//   banners?: Banner[];
//   /** Autoplay delay in ms */
//   autoSlideInterval?: number;
//   /** Extra classes for the outer wrapper (e.g. "mt-20") */
//   className?: string;
// }

// /* -------------------------------------------------------------------------- */
// /*                                   Config                                   */
// /* -------------------------------------------------------------------------- */

// // Must match Tailwind's `md` breakpoint (768px).
// const DESKTOP_MEDIA = "(min-width: 768px)";
// const MOBILE_MEDIA = "(max-width: 767px)";

// // Reserve exact space before the image loads -> zero layout shift (CLS = 0).
// // Mobile: 941x1672, Desktop: 5913x2250
// const ASPECT_CLASSES = "aspect-[941/1672] md:aspect-[5913/2250]";

// /* -------------------------------------------------------------------------- */
// /*                                   Helpers                                  */
// /* -------------------------------------------------------------------------- */

// /** Pick the image for a device type, falling back to the other one if missing. */
// function pickImage(banner: Banner, type: "mobile" | "desktop") {
//   const valid = banner.images?.filter((img) => img?.url) ?? [];
//   return (
//     valid.find((img) => img.type === type) ??
//     valid.find((img) => img.type !== type)
//   );
// }

// /** Same URL logic you had before: relative slugs live under /shop/. */
// function buildHref(redirect?: string) {
//   if (!redirect) return null;
//   const value = redirect.trim();
//   if (!value) return null;
//   if (/^https?:\/\//i.test(value)) return value; // external
//   if (value.startsWith("/")) return value; // already an absolute path
//   return `/shop/${value.toLowerCase()}`;
// }

// const isExternal = (href: string) => /^https?:\/\//i.test(href);

// /* -------------------------------------------------------------------------- */
// /*                                    Slide                                   */
// /* -------------------------------------------------------------------------- */

// interface SlideProps {
//   banner: Banner;
//   index: number;
//   total: number;
//   isActive: boolean;
//   isFirst: boolean;
// }

// const Slide = React.memo(function Slide({
//   banner,
//   index,
//   total,
//   isActive,
//   isFirst,
// }: SlideProps) {
//   const desktop = pickImage(banner, "desktop");
//   const mobile = pickImage(banner, "mobile");
//   if (!desktop && !mobile) return null;

//   // Meaningful alt text is the biggest on-page SEO signal for images.
//   const alt =
//     banner.title?.trim() ||
//     banner.description?.trim() ||
//     `Promotional banner ${index + 1}`;

//   const common = {
//     alt,
//     fill: true,
//     sizes: "100vw",
//     quality: 80,
//     // Only the first slide is LCP -> high priority. All others are lazy.
//     priority: isFirst,
//   };

//   // getImageProps = Next.js image optimisation + <picture> art direction.
//   // The browser downloads ONLY the banner for the current viewport.
//   const { props: desktopProps } = getImageProps({
//     ...common,
//     src: (desktop ?? mobile)!.url,
//   });
//   const { props: mobileProps } = getImageProps({
//     ...common,
//     src: (mobile ?? desktop)!.url,
//   });

//   // When images are not optimised (`unoptimized: true` in next.config, or a
//   // custom loader), getImageProps returns NO srcSet. A <source> without
//   // srcSet is ignored by the browser, so the <img> fallback (mobile) would be
//   // shown everywhere. Falling back to `src` keeps art direction working.
//   const { srcSet: mobileSrcSetRaw, ...imgProps } = mobileProps;
//   const desktopSrcSet = desktopProps.srcSet ?? desktopProps.src;
//   const mobileSrcSet = mobileSrcSetRaw ?? mobileProps.src;

//   // Link: prefer the redirect of the image set that is available.
//   const href =
//     buildHref(desktop?.redirect) ?? buildHref(mobile?.redirect) ?? null;
//   const external = href ? isExternal(href) : false;

//   const picture = (
//     <picture>
//       <source media={DESKTOP_MEDIA} srcSet={desktopSrcSet} />
//       <source media={MOBILE_MEDIA} srcSet={mobileSrcSet} />
//       {/* eslint-disable-next-line @next/next/no-img-element */}
//       <img {...imgProps} alt={alt} draggable={false} className="object-cover" />
//     </picture>
//   );

//   return (
//     <div
//       role="group"
//       aria-roledescription="slide"
//       aria-label={`${index + 1} of ${total}`}
//       aria-hidden={!isActive}
//       className="relative h-full w-full shrink-0"
//     >
//       {href ? (
//         <Link
//           href={href}
//           aria-label={alt}
//           // Inactive slides must not be reachable by keyboard.
//           tabIndex={isActive ? 0 : -1}
//           className="absolute inset-0 block focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
//           {...(external
//             ? { target: "_blank", rel: "noopener noreferrer" }
//             : {})}
//         >
//           {picture}
//         </Link>
//       ) : (
//         picture
//       )}

//       {/* Visible only to crawlers/screen readers; keeps text content in HTML */}
//       {banner.description ? (
//         <p className="sr-only">{banner.description}</p>
//       ) : null}
//     </div>
//   );
// });

// /* -------------------------------------------------------------------------- */
// /*                                  Controls                                  */
// /* -------------------------------------------------------------------------- */

// const Dots = React.memo(function Dots({
//   total,
//   current,
//   onSelect,
// }: {
//   total: number;
//   current: number;
//   onSelect: (i: number) => void;
// }) {
//   return (
//     <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 space-x-2">
//       {Array.from({ length: total }).map((_, i) => (
//         <button
//           key={i}
//           type="button"
//           onClick={() => onSelect(i)}
//           aria-label={`Go to banner ${i + 1}`}
//           aria-current={i === current}
//           className={`h-2 w-2 rounded-full transition-all duration-200 md:h-3 md:w-3 ${
//             i === current ? "scale-110 bg-white" : "bg-white/50 hover:bg-white/75"
//           }`}
//         />
//       ))}
//     </div>
//   );
// });

// const ArrowButton = ({
//   direction,
//   onClick,
// }: {
//   direction: "prev" | "next";
//   onClick: () => void;
// }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     aria-label={direction === "prev" ? "Previous banner" : "Next banner"}
//     className={`absolute top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white opacity-0 transition-opacity hover:bg-black/60 focus-visible:opacity-100 group-hover:opacity-100 md:flex ${
//       direction === "prev" ? "left-4" : "right-4"
//     }`}
//   >
//     <svg
//       width="20"
//       height="20"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       aria-hidden="true"
//     >
//       <path d={direction === "prev" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
//     </svg>
//   </button>
// );

// /* -------------------------------------------------------------------------- */
// /*                                   Slider                                   */
// /* -------------------------------------------------------------------------- */

// const SWIPE_THRESHOLD = 50;

// const BannerSection: React.FC<BannerSectionProps> = ({
//   banners = [],
//   autoSlideInterval = 4000,
//   className = "",
// }) => {
//   // Drop banners that have no usable image.
//   const slides = useMemo(
//     () => banners.filter((b) => b?.images?.some((img) => img?.url)),
//     [banners],
//   );
//   const total = slides.length;

//   const [current, setCurrent] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);
//   const [isFocused, setIsFocused] = useState(false);
//   const [isTabHidden, setIsTabHidden] = useState(false);
//   const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
//   const [touchStartX, setTouchStartX] = useState<number | null>(null);

//   const next = useCallback(
//     () => setCurrent((i) => (total ? (i + 1) % total : 0)),
//     [total],
//   );
//   const prev = useCallback(
//     () => setCurrent((i) => (total ? (i - 1 + total) % total : 0)),
//     [total],
//   );

//   // Respect prefers-reduced-motion (accessibility + no autoplay for those users)
//   useEffect(() => {
//     const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
//     setPrefersReducedMotion(mq.matches);
//     const onChange = (e: MediaQueryListEvent) =>
//       setPrefersReducedMotion(e.matches);
//     mq.addEventListener("change", onChange);
//     return () => mq.removeEventListener("change", onChange);
//   }, []);

//   // Don't burn CPU while the tab is in the background
//   useEffect(() => {
//     const onVisibility = () => setIsTabHidden(document.hidden);
//     document.addEventListener("visibilitychange", onVisibility);
//     return () => document.removeEventListener("visibilitychange", onVisibility);
//   }, []);

//   const isPaused =
//     isHovered || isFocused || isTabHidden || prefersReducedMotion || total <= 1;

//   // Timeout (not interval) keyed on `current` -> resets after manual navigation
//   // and stays perfectly in sync with the progress bar.
//   useEffect(() => {
//     if (isPaused) return;
//     const id = setTimeout(next, autoSlideInterval);
//     return () => clearTimeout(id);
//   }, [current, isPaused, next, autoSlideInterval]);

//   // Keep index valid if the banners list shrinks
//   useEffect(() => {
//     if (current >= total && total > 0) setCurrent(0);
//   }, [current, total]);

//   const onTouchStart = (e: React.TouchEvent) =>
//     setTouchStartX(e.touches[0].clientX);

//   const onTouchEnd = (e: React.TouchEvent) => {
//     if (touchStartX === null) return;
//     const delta = e.changedTouches[0].clientX - touchStartX;
//     if (Math.abs(delta) > SWIPE_THRESHOLD) (delta < 0 ? next : prev)();
//     setTouchStartX(null);
//   };

//   if (!total) return null; // Render nothing rather than an empty placeholder

//   return (
//     <section
//       aria-roledescription="carousel"
//       aria-label="Featured banners"
//       className={`group relative w-full touch-pan-y overflow-hidden ${ASPECT_CLASSES} ${className}`}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//       onFocus={() => setIsFocused(true)}
//       onBlur={() => setIsFocused(false)}
//       onTouchStart={onTouchStart}
//       onTouchEnd={onTouchEnd}
//     >
//       {/*
//         ALL slides are rendered in the HTML (not just the active one), so
//         crawlers see every banner image + link. Only the transform changes.
//       */}
//       <div
//         className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
//         style={{ transform: `translateX(-${current * 100}%)` }}
//         aria-live={isPaused ? "polite" : "off"}
//       >
//         {slides.map((banner, i) => (
//           <Slide
//             key={banner.id}
//             banner={banner}
//             index={i}
//             total={total}
//             isActive={i === current}
//             isFirst={i === 0}
//           />
//         ))}
//       </div>

//       {total > 1 && (
//         <>
//           <ArrowButton direction="prev" onClick={prev} />
//           <ArrowButton direction="next" onClick={next} />
//           <Dots total={total} current={current} onSelect={setCurrent} />

//           {/* CSS-only progress bar (no framer-motion needed) */}
//           {!isPaused && (
//             <div className="absolute bottom-0 left-0 h-1 w-full bg-black/20">
//               <div
//                 key={current}
//                 className="h-full bg-white"
//                 style={{
//                   animation: `banner-progress ${autoSlideInterval}ms linear forwards`,
//                 }}
//               />
//             </div>
//           )}
//           <style>{`@keyframes banner-progress{from{width:0}to{width:100%}}`}</style>
//         </>
//       )}
//     </section>
//   );
// };

// export default BannerSection;

"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export interface BannerImage {
  title?: string;
  description?: string;
  url: string;
  redirectionUrl?: string;
  order?: number;
}

export interface BannerCampaign {
  _id?: string;
  name?: string;
  isActive?: boolean;
  images?: {
    mobile?: BannerImage[];
    desktop?: BannerImage[];
  };
}

type Variant = "mobile" | "desktop";

interface BannerSectionProps {
  banners?: BannerCampaign | null;
  /** Autoplay delay in ms */
  autoSlideInterval?: number;
  /** Extra classes for the wrapper (e.g. "mt-20") */
  className?: string;
}

/* -------------------------------------------------------------------------- */
/*                                   Config                                   */
/* -------------------------------------------------------------------------- */

// Must match Tailwind's `md` breakpoint (768px).
const VIEWPORT_QUERY: Record<Variant, string> = {
  mobile: "(max-width: 767px)",
  desktop: "(min-width: 768px)",
};

// Media query of the viewport where this variant must NOT download anything.
const OPPOSITE_QUERY: Record<Variant, string> = {
  mobile: "(min-width: 768px)",
  desktop: "(max-width: 767px)",
};

// Wrapper classes: exact aspect ratio (zero CLS) + show/hide per breakpoint.
const VARIANT_CLASSES: Record<Variant, string> = {
  mobile: "aspect-[941/2000] md:hidden",
  desktop: "hidden aspect-[5913/2900] md:block",
};

// 1x1 transparent GIF. Used so the "wrong" device's <picture> never downloads
// its real image (even for eager/priority images).
const BLANK_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const SWIPE_THRESHOLD = 50;

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

const isExternal = (href: string) => /^https?:\/\//i.test(href);

/** Absolute paths / full URLs are used as-is, bare slugs live under /shop/. */
function buildHref(redirectionUrl?: string) {
  const value = redirectionUrl?.trim();
  if (!value) return null;
  if (isExternal(value) || value.startsWith("/")) return value;
  return `/shop/${value.toLowerCase()}`;
}

function cleanAndSort(list?: BannerImage[]) {
  return (list ?? [])
    .filter((item) => item?.url)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/* -------------------------------------------------------------------------- */
/*                                    Slide                                   */
/* -------------------------------------------------------------------------- */

interface SlideProps {
  item: BannerImage;
  index: number;
  total: number;
  isActive: boolean;
  isFirst: boolean;
  variant: Variant;
  campaignName?: string;
}

const Slide = React.memo(function Slide({
  item,
  index,
  total,
  isActive,
  isFirst,
  variant,
  campaignName,
}: SlideProps) {
  // Meaningful alt text = strongest on-page SEO signal for images.
  const alt =
    item.title?.trim() ||
    item.description?.trim() ||
    `${campaignName || "Promotional"} banner ${index + 1}`;

  const { props } = getImageProps({
    src: item.url,
    alt,
    fill: true,
    sizes: "100vw",
    quality: 80,
    // Only the first slide is the LCP candidate.
    priority: isFirst,
  });
  const href = buildHref(item.redirectionUrl);
  const external = href ? isExternal(href) : false;

  const picture = (
    <picture>
      <source media={OPPOSITE_QUERY[variant]} srcSet={BLANK_PIXEL} />
      {}
      <img {...props} alt={alt} draggable={false} className="object-cover" />
    </picture>
  );

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      aria-hidden={!isActive}
      className="relative h-full w-full shrink-0"
    >
      {href ? (
        <Link
          href={href}
          aria-label={alt}
          tabIndex={isActive ? 0 : -1}
          className="absolute inset-0 block focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {picture}
        </Link>
      ) : (
        picture
      )}

      {item.description ? <p className="sr-only">{item.description}</p> : null}
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/*                                  Controls                                  */
/* -------------------------------------------------------------------------- */

const Dots = React.memo(function Dots({
  total,
  current,
  onSelect,
}: {
  total: number;
  current: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 space-x-2">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Go to banner ${i + 1}`}
          aria-current={i === current}
          className={`h-2 w-2 rounded-full transition-all duration-200 md:h-3 md:w-3 ${
            i === current
              ? "scale-110 bg-white"
              : "bg-white/50 hover:bg-white/75"
          }`}
        />
      ))}
    </div>
  );
});

const ArrowButton = ({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={direction === "prev" ? "Previous banner" : "Next banner"}
    className={`absolute top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-black/60 focus-visible:opacity-100 md:flex ${
      direction === "prev" ? "left-4" : "right-4"
    }`}
  >
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === "prev" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
    </svg>
  </button>
);

/* -------------------------------------------------------------------------- */
/*                         Slider (one per device type)                       */
/* -------------------------------------------------------------------------- */

interface SliderProps {
  items: BannerImage[];
  variant: Variant;
  campaignName?: string;
  autoSlideInterval: number;
  className?: string;
}

function Slider({
  items,
  variant,
  campaignName,
  autoSlideInterval,
  className = "",
}: SliderProps) {
  const total = items.length;

  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  // Is this slider the one currently visible for the viewport?
  const [isViewportMatch, setIsViewportMatch] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const next = useCallback(
    () => setCurrent((i) => (total ? (i + 1) % total : 0)),
    [total],
  );
  const prev = useCallback(
    () => setCurrent((i) => (total ? (i - 1 + total) % total : 0)),
    [total],
  );

  // Only run autoplay on the slider that matches the current viewport.
  useEffect(() => {
    const mq = window.matchMedia(VIEWPORT_QUERY[variant]);
    setIsViewportMatch(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsViewportMatch(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [variant]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isPaused =
    !isViewportMatch ||
    isHovered ||
    isFocused ||
    isTabHidden ||
    prefersReducedMotion ||
    total <= 1;

  // Timeout keyed on `current` -> resets after manual navigation and stays in
  // sync with the CSS progress bar.
  useEffect(() => {
    if (isPaused) return;
    const id = setTimeout(next, autoSlideInterval);
    return () => clearTimeout(id);
  }, [current, isPaused, next, autoSlideInterval]);

  useEffect(() => {
    if (current >= total && total > 0) setCurrent(0);
  }, [current, total]);

  const onTouchStart = (e: React.TouchEvent) =>
    setTouchStartX(e.touches[0].clientX);

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > SWIPE_THRESHOLD) (delta < 0 ? next : prev)();
    setTouchStartX(null);
  };

  if (!total) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={campaignName ? `${campaignName} banners` : "Featured banners"}
      className={`group relative w-full touch-pan-y overflow-hidden ${VARIANT_CLASSES[variant]} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* ALL slides are in the HTML so crawlers see every image + link. */}
      <div
        className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(-${current * 100}%)` }}
        aria-live={isPaused ? "polite" : "off"}
      >
        {items.map((item, i) => (
          <Slide
            key={`${item.url}-${item.order ?? i}`}
            item={item}
            index={i}
            total={total}
            isActive={i === current}
            isFirst={i === 0}
            variant={variant}
            campaignName={campaignName}
          />
        ))}
      </div>

      {total > 1 && (
        <>
          <ArrowButton direction="prev" onClick={prev} />
          <ArrowButton direction="next" onClick={next} />
          <Dots total={total} current={current} onSelect={setCurrent} />

          {!isPaused && (
            <div className="absolute bottom-0 left-0 h-1 w-full bg-black/20">
              <div
                key={current}
                className="h-full bg-white"
                style={{
                  animation: `banner-progress ${autoSlideInterval}ms linear forwards`,
                }}
              />
            </div>
          )}
          <style>{`@keyframes banner-progress{from{width:0}to{width:100%}}`}</style>
        </>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Wrapper                                  */
/* -------------------------------------------------------------------------- */

const BannerSection: React.FC<BannerSectionProps> = ({
  banners,
  autoSlideInterval = 4000,
  className = "",
}) => {
  const { mobile, desktop } = useMemo(() => {
    const m = cleanAndSort(banners?.images?.mobile);
    const d = cleanAndSort(banners?.images?.desktop);
    // If one device has no banners, fall back to the other so nothing is empty.
    return { mobile: m.length ? m : d, desktop: d.length ? d : m };
  }, [banners]);

  if (!banners || banners.isActive === false) return null;
  if (!mobile.length && !desktop.length) return null;

  return (
    <>
      <Slider
        items={mobile}
        variant="mobile"
        campaignName={banners.name}
        autoSlideInterval={autoSlideInterval}
        className={className}
      />
      <Slider
        items={desktop}
        variant="desktop"
        campaignName={banners.name}
        autoSlideInterval={autoSlideInterval}
        className={className}
      />
    </>
  );
};

export default BannerSection;
