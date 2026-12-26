"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const IS_FREELANCE_MODE =
  process.env.NEXT_PUBLIC_PORTFOLIO_MODE?.toLowerCase() === "freelance";

const ALL_NAV_ITEMS = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "services", label: "Services", href: "/services" },
  { id: "architecture", label: "Architecture", href: "/architecture" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/contact" },
] as const;

const NAV_ITEMS = IS_FREELANCE_MODE
  ? ALL_NAV_ITEMS.filter((item) => item.id !== "contact")
  : ALL_NAV_ITEMS;

type NavId = (typeof ALL_NAV_ITEMS)[number]["id"];

function getActiveId(pathname: string): NavId {
  if (pathname === "/" || pathname === "") return "home";
  const match = NAV_ITEMS.find(
    (item) => item.href !== "/" && pathname.startsWith(item.href)
  );
  return match ? match.id : "home";
}

export default function Navbar() {
  const pathname = usePathname();
  const routeActive = getActiveId(pathname);

  const [clickedActive, setClickedActive] = useState<NavId | null>(null);
  const [hovered, setHovered] = useState<NavId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Sync optimistic tab once navigation settles
  useEffect(() => {
    setClickedActive(null);
  }, [pathname]);

  const active = clickedActive ?? routeActive;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 z-[100] flex flex-col items-center px-4 pointer-events-none transition-[top] duration-300 ease-out ${scrolled ? "top-2.5 sm:top-3" : "top-4 sm:top-6"
        }`}
    >
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className={`pointer-events-auto flex w-full max-w-[780px] items-center justify-between rounded-full bg-white/[0.97] backdrop-blur-md px-4 sm:px-5 transition-all duration-300 ease-out ${scrolled
          ? "py-1.5 sm:py-2 border border-[#c8dced] shadow-[0_14px_34px_rgba(6,32,53,0.14),0_4px_10px_rgba(6,32,53,0.06)]"
          : "py-2 sm:py-2.5 border border-[#d6e5f2] shadow-[0_10px_28px_rgba(6,32,53,0.10),0_2px_6px_rgba(6,32,53,0.05)]"
          }`}
      >
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center shrink-0 pl-1 sm:pl-2 group focus:outline-none"
          aria-label="Jeremiah home"
        >
          <Image
            src="/logo/jeremiah-cargo.png"
            alt="Jeremiah"
            width={3132}
            height={920}
            className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            priority
          />
        </Link>

        {/* Desktop links */}
        <div className="relative hidden md:block pr-1">
          <ul
            className="relative z-10 flex items-center gap-1"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              const isHovered = hovered === item.id;
              return (
                <li
                  key={item.id}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    onClick={() => setClickedActive(item.id)}
                    onMouseEnter={() => setHovered(item.id)}
                    className={`relative z-10 block rounded-full px-4 py-1.5 text-[14px] font-semibold transition-colors whitespace-nowrap ${isActive || isHovered
                      ? "text-[#062035]"
                      : "text-[#062035]/70"
                      }`}
                  >
                    {isActive && !hovered && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#dff2fc]"
                      />
                    )}
                    {isHovered && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#89c2e6]/75"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full text-[#062035] transition-colors hover:bg-[#e5ebf1]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </motion.nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden mt-2.5 w-full max-w-[400px] rounded-3xl bg-white/[0.98] p-3 shadow-[0_16px_40px_rgba(6,32,53,0.16)] border border-[#e5ebf1]"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${isActive
                        ? "bg-[#e5ebf1] text-[#062035]"
                        : "text-[#062035]/75 hover:bg-[#e5ebf1]/60 hover:text-[#062035]"
                        }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1e62a0]" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
