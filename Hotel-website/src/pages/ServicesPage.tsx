import React from "react";
import PageHeader from "../components/site/PageHeader";
import LuxuryServices from "../components/site/LuxuryServices";
import LuxuryFooter from "../components/site/LuxuryFooter";
import { useTitle } from "../lib/useTitle";

export default function ServicesPage() {
  useTitle("All Services & Privileges — Hotel");

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans text-slate-900">
      <PageHeader />
      <main className="pt-4 pb-12">
        <LuxuryServices />
      </main>
      <LuxuryFooter />
    </div>
  );
}
