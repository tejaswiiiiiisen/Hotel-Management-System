import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight, Building2 } from "lucide-react";
import WavyLines from "./WavyLines";
import HeaderActions from "./HeaderActions";
import { useBranch } from "../../context/BranchContext";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Services", href: "/services" },
  { label: "Experiences", href: "/experiences" },
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Hero() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentBranch, branches } = useBranch();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <section className="relative h-[100vh] min-h-[700px] w-full overflow-hidden font-sans text-white select-none">
      {/* 1. FULL-BLEED BACKGROUND WITH DYNAMIC BRANCH IMAGE CROSS-FADE */}
      <div className="absolute inset-0">
        {branches.map((b) => (
          <div
            key={b.code}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentBranch.code === b.code ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
            }`}
          >
            <img
              src={b.heroImage}
              alt={b.name}
              className="h-full w-full object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* 2. LEGIBILITY & VIGNETTE OVERLAYS */}
      {/* Dark top vignette for text and icon contrast */}
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-black/65 via-black/30 to-transparent pointer-events-none" />

      {/* Subtle global darkening for imagery depth */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      {/* 3. BOTTOM FOG TRANSITION */}
      {/* Smooth linear gradient fading from transparent into soft mist white (#F8F9FA) over the bottom 25% */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#F8F9FA] via-[#F8F9FA]/80 to-transparent z-10" />

      {/* Curved white SVG wave lines accenting the mist fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[6%] z-10 opacity-70">
        <WavyLines className="h-[140px] sm:h-[180px] w-full text-white" />
      </div>

      {/* 4. TOP HEADER ROW (MOBILE TOGGLE & TOP-RIGHT UTILITY ICONS) */}
      <div className="absolute inset-x-0 top-6 sm:top-8 z-30 px-5 sm:px-12 flex items-center justify-between">
        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="sm:hidden flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[rgba(255,255,255,0.14)] backdrop-blur-[16px] border border-[rgba(255,255,255,0.28)] text-white hover:bg-[rgba(255,255,255,0.25)] shadow-md transition-all cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div className="hidden sm:block" />

        {/* Top-Right Utility Icons (3 circular glassmorphic icon buttons 42px x 42px) */}
        <HeaderActions variant="glass" />
      </div>

      {/* 5. CENTER HERO HEADER & FLOATING PILL NAVBAR */}
      <div className="pointer-events-none absolute inset-x-0 top-[16vh] sm:top-[14vh] z-20 flex flex-col items-center text-center px-4">
        {/* Active Property / Branch Badge */}
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("hotel_open_branch_switcher"))}
          title="Click to switch branch/property"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-black/45 hover:bg-black/70 px-4 py-1.5 text-xs font-semibold backdrop-blur-xl border border-white/25 text-white shadow-lg mb-3 transition-all cursor-pointer hover:scale-102"
        >
          <Building2 className="h-3.5 w-3.5 text-amber-300" />
          <span className="font-serif tracking-widest uppercase font-bold text-amber-300">{currentBranch.name}</span>
          <span className="text-white/40">|</span>
          <span className="font-mono text-[11px] text-white/90">#{currentBranch.code}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
        </button>

        {/* Massive, airy serif title "Hotel" (clamp(4.5rem, 9vw, 8rem), crisp white, subtle drop shadow) */}
        <h1
          className="font-serif font-normal leading-none tracking-wide text-white drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
          style={{ fontSize: "clamp(4.2rem, 8.5vw, 7.5rem)" }}
        >
          {currentBranch.name}
        </h1>

        {/* Destination poetic subtitle */}
        <p className="mt-2 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-white/85 drop-shadow-md max-w-xl">
          {currentBranch.tagline}
        </p>

        {/* Floating Pill Navbar (centered directly below title inside dark translucent glass pill) */}
        <nav className="pointer-events-auto mt-6 hidden sm:flex items-center gap-1.5 rounded-full bg-[rgba(20,25,30,0.45)] backdrop-blur-[14px] p-1.5 border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.25)] transition-all duration-300">
          {navItems.map((it) => {
            const active = isActive(it.href);
            return (
              <Link
                key={it.label}
                to={it.href}
                className={`relative px-5 py-2 text-xs sm:text-[13px] font-medium tracking-wide rounded-full transition-all duration-300 ${
                  active
                    ? "bg-white text-slate-900 shadow-md font-semibold scale-102"
                    : "text-white/80 hover:text-white hover:bg-white/15"
                }`}
              >
                {it.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[1100] bg-black/90 backdrop-blur-2xl text-white transition-all animate-in fade-in sm:hidden flex flex-col p-6 overflow-y-auto">
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <span className="font-serif text-2xl font-normal text-white">Hotel</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col space-y-2 mt-6">
            {navItems.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3.5 text-base font-medium rounded-xl transition-all ${
                    active
                      ? "bg-[#5B46B6]/20 text-[#5B46B6] border-l-4 border-[#5B46B6]"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
