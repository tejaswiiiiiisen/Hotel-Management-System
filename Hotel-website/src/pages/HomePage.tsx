import React from "react";
import Hero from "../components/site/Hero";
import SignatureSuites from "../components/site/SignatureSuites";
import CuratedExperiences from "../components/site/CuratedExperiences";
import LuxuryServices from "../components/site/LuxuryServices";
import HomeIntro from "../components/site/HomeIntro";
import LuxuryFooter from "../components/site/LuxuryFooter";
import { useTitle } from "../lib/useTitle";

export default function HomePage() {
  useTitle("Hotel | Ultra-Luxury Tropical Resorts & Sanctuaries");

  return (
    <div className="font-sans bg-[#F8F9FA] text-slate-900 overflow-x-hidden selection:bg-[#5B46B6] selection:text-white">
      {/* 1. HERO & NAVIGATION WITH DYNAMIC PER-BRANCH IMAGE */}
      <Hero />

      {/* 2. LIVE DASHBOARD ROOMS & SUITES ROSTER */}
      <SignatureSuites />

      {/* 3. CURATED EXPERIENCES & WELLNESS (Split Editorial Showcase) */}
      <CuratedExperiences />

      {/* 4. ALL RESORT SERVICES & BESPOKE PRIVILEGES */}
      <LuxuryServices />

      {/* 5. EDITORIAL RESORT STORY */}
      <section className="bg-white py-12 border-t border-slate-100">
        <HomeIntro />
      </section>

      {/* 6. MINIMAL, STRUCTURED LUXURY FOOTER */}
      <LuxuryFooter />
    </div>
  );
}
