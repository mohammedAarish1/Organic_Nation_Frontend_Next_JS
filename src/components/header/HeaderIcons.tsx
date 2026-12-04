// "use client";

// import { useState, useCallback, useRef, useEffect, memo } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { ShoppingCart, Heart, User, LogIn } from "lucide-react";

// import { useAppSelector } from "@/lib/hooks";
// import { useLogoutMutation } from "@/lib/services/api/authApi";
// import UserMenu from "../user/UserMenu";
// import SearchButton from "../menu/SearchButton";
// import { useProducts } from "../providers/ProductsProvider";
// import { Product } from "@/types";
// import { toast } from "react-toastify";
// import { useRouter } from "next/navigation";

// export const HeaderIcons = memo(function HeaderIcons() {
//   const { products } = useProducts();
//   const { wishlistProducts } = useAppSelector((state) => state.wishlist);
//   const { user } = useAppSelector((state) => state.auth);
//   const { totalCartItems } = useAppSelector((state) => state.cart);
//   const [showUserMenu, setShowUserMenu] = useState(false);
//   const menuRef = useRef<HTMLDivElement>(null);
//   const router = useRouter();
//   const [logout] = useLogoutMutation();
//   // ✅ useCallback: stable reference, no re-subscription on every render
//   const handleLogout = useCallback(async () => {
//     const result = await logout().unwrap();
//     if (result?.success) {
//       setShowUserMenu(false);
//       toast.success("Logged Out Successfully");
//       router.push("/login");
//     } else {
//       toast.error("Something went wrong");
//     }
//   }, [logout]);

//   const toggleUserMenu = useCallback(
//     () => setShowUserMenu((prev) => !prev),
//     [],
//   );

//   // Close on outside click
//   useEffect(() => {
//     if (!showUserMenu) return;
//     const handler = (e: MouseEvent) => {
//       if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
//         setShowUserMenu(false);
//       }
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, [showUserMenu]);

//   // Close on Escape
//   useEffect(() => {
//     if (!showUserMenu) return;
//     const handler = (e: KeyboardEvent) => {
//       if (e.key === "Escape") setShowUserMenu(false);
//     };
//     document.addEventListener("keydown", handler);
//     return () => document.removeEventListener("keydown", handler);
//   }, [showUserMenu]);

//   // ✅ Search suggestions are memoised per product list reference
//   const fetchSuggestions = useCallback(
//     async (query: string): Promise<Product[]> => {
//       const q = query.toLowerCase().trim();
//       return products
//         .filter(
//           (p) =>
//             p.name.toLowerCase().includes(q) ||
//             p.category.toLowerCase().includes(q),
//         )
//         .slice(0, 8);
//     },
//     [products], // only recalculates when the products list reference changes
//   );

//   return (
//     <div className="flex items-center">
//       {/* Search */}
//       <SearchButton fetchSuggestions={fetchSuggestions} />

//       {/* Wishlist */}
//       <Link href="/wishlist">
//         <motion.button
//           whileHover={{ scale: 1.1, rotate: 5 }}
//           whileTap={{ scale: 0.9 }}
//           className="relative hidden rounded-full p-2 transition-colors hover:bg-[#F5F5DC] sm:block"
//           aria-label={`Wishlist (${wishlistProducts?.length ?? 0} items)`}
//         >
//           <Heart className="text-muted h-5 w-5" aria-hidden="true" />
//           {/* ✅ Only render badge when there are items — skip empty DOM node */}
//           {wishlistProducts?.length > 0 && (
//             <span className="text-primary absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-xs font-semibold">
//               {wishlistProducts.length}
//             </span>
//           )}
//         </motion.button>
//       </Link>

//       {/* Cart */}
//       <Link href="/cart">
//         <motion.button
//           whileHover={{ scale: 1.1, rotate: -5 }}
//           whileTap={{ scale: 0.9 }}
//           className="relative rounded-full p-2 transition-colors hover:bg-[#F5F5DC]"
//           aria-label={`Cart (${totalCartItems} items)`}
//         >
//           <ShoppingCart className="text-muted h-5 w-5" aria-hidden="true" />
//           {totalCartItems > 0 && (
//             <span className="text-primary absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-xs font-semibold">
//               {totalCartItems}
//             </span>
//           )}
//         </motion.button>
//       </Link>

//       {/* User / Login */}
//       {user ? (
//         <div className="relative" ref={menuRef}>
//           <motion.button
//             onClick={toggleUserMenu}
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             className="rounded-full p-2 transition-colors hover:bg-[#F5F5DC]"
//             aria-label="Open user menu"
//             aria-expanded={showUserMenu}
//           >
//             <User className="text-muted h-5 w-5" aria-hidden="true" />
//           </motion.button>
//           <UserMenu
//             showMenu={showUserMenu}
//             setShowUserMenu={setShowUserMenu}
//             user={user}
//             menuRef={menuRef}
//             onLogout={handleLogout}
//           />
//         </div>
//       ) : (
//         <Link href="/login">
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             className="rounded-full p-2 transition-colors hover:bg-[#F5F5DC]"
//             aria-label="Log in"
//           >
//             <LogIn className="text-muted h-5 w-5" aria-hidden="true" />
//           </motion.button>
//         </Link>
//       )}
//     </div>
//   );
// });

"use client";

import { useState, useCallback, useRef, useEffect, memo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, User, LogIn } from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

import { useAppSelector } from "@/lib/hooks";
import { useLogoutMutation } from "@/lib/services/api/authApi";
import UserMenu from "../user/UserMenu";
import SearchButton from "../menu/SearchButton";
import { useProducts } from "../providers/ProductsProvider";
import { Product } from "@/types";

// Shared glass icon-button look
const iconBtn =
  "relative flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/40 text-[#3E2723] shadow-sm transition-colors hover:bg-white/90 hover:text-[#7A3939] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A7D3F] sm:h-10 sm:w-10";

const badge =
  "absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8B4545] px-1 text-[11px] font-semibold text-white ring-2 ring-white/80";

export const HeaderIcons = memo(function HeaderIcons() {
  const { products } = useProducts();
  const { wishlistProducts } = useAppSelector((state) => state.wishlist);
  const { user } = useAppSelector((state) => state.auth);
  const { totalCartItems } = useAppSelector((state) => state.cart);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [logout] = useLogoutMutation();

  const handleLogout = useCallback(async () => {
    const result = await logout().unwrap();
    if (result?.success) {
      setShowUserMenu(false);
      toast.success("Logged Out Successfully");
      router.push("/login");
    } else {
      toast.error("Something went wrong");
    }
  }, [logout, router]);

  const toggleUserMenu = useCallback(
    () => setShowUserMenu((prev) => !prev),
    [],
  );

  // Close on outside click + Escape
  useEffect(() => {
    if (!showUserMenu) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowUserMenu(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [showUserMenu]);

  const fetchSuggestions = useCallback(
    async (query: string): Promise<Product[]> => {
      const q = query.toLowerCase().trim();
      return products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q),
        )
        .slice(0, 8);
    },
    [products],
  );

  const wishlistCount = wishlistProducts?.length ?? 0;

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <SearchButton fetchSuggestions={fetchSuggestions} />

      {/* Wishlist — hidden on very small screens */}
      <motion.div
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="hidden sm:block"
      >
        <Link
          href="/wishlist"
          className={iconBtn}
          aria-label={`Wishlist (${wishlistCount} items)`}
        >
          <Heart className="h-4 w-4" aria-hidden="true" />
          {wishlistCount > 0 && <span className={badge}>{wishlistCount}</span>}
        </Link>
      </motion.div>

      {/* Cart */}
      <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
        <Link
          href="/cart"
          className={iconBtn}
          aria-label={`Cart (${totalCartItems} items)`}
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          {totalCartItems > 0 && (
            <span className={badge}>{totalCartItems}</span>
          )}
        </Link>
      </motion.div>

      {/* User / Login */}
      {user ? (
        <div className="relative" ref={menuRef}>
          <motion.button
            type="button"
            onClick={toggleUserMenu}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className={iconBtn}
            aria-label="Open user menu"
            aria-expanded={showUserMenu}
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </motion.button>
          <UserMenu
            showMenu={showUserMenu}
            setShowUserMenu={setShowUserMenu}
            user={user}
            menuRef={menuRef}
            onLogout={handleLogout}
          />
        </div>
      ) : (
        <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
          <Link href="/login" className={iconBtn} aria-label="Log in">
            <LogIn className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      )}
    </div>
  );
});
