import React, { createContext, useContext, useState, useEffect } from "react";
import { apiFetch } from "../lib/api";
import { showSuccess } from "../utils/toast";

export interface Branch {
  id: number;
  code: string; // #AS435, #CH560, #MA330, #JP01, #AJ01
  orgId: string;
  name: string;
  industry: string;
  status: "Active" | "Inactive";
  description: string;
  date: string;
  location: string;
  heroImage: string;
  tagline: string;
}

export const BRANCHES: Branch[] = [
  {
    id: 1,
    code: "AJ01",
    orgId: "AJ01",
    name: "Ajmer Branch",
    industry: "Hotel & Hospitality",
    status: "Active",
    description: "Ajmer prime location hotel branch",
    date: "9/29/2026",
    location: "Ajmer, Rajasthan (Ana Sagar Lakefront)",
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2560&q=90",
    tagline: "Prime lakeside luxury facing Ana Sagar & majestic Aravalli peaks",
  },
  {
    id: 2,
    code: "JP01",
    orgId: "JP01",
    name: "Jaipur Branch",
    industry: "Hotel & Hospitality",
    status: "Active",
    description: "Jaipur pink city heritage branch",
    date: "9/29/2026",
    location: "Jaipur, Rajasthan (Pink City Palace Enclave)",
    heroImage: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2560&q=90",
    tagline: "Timeless Pink City royal heritage pavilions & royal courtyards",
  },
  {
    id: 3,
    code: "AS435",
    orgId: "AS435",
    name: "Ashirwad",
    industry: "Hotel & Hospitality",
    status: "Active",
    description: "Luxury resort & suites",
    date: "9/29/2026",
    location: "Ashirwad Complex, Hilltop Valley",
    heroImage: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2560&q=90",
    tagline: "Private hillside retreat with panoramic valleys & spa sanctuaries",
  },
  {
    id: 4,
    code: "CH560",
    orgId: "CH560",
    name: "Cheery Clothing",
    industry: "Hotel & Hospitality",
    status: "Active",
    description: "Boutique hotel apparel & merchandise",
    date: "9/29/2026",
    location: "Apparel Hub & Lifestyle Promenade",
    heroImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2560&q=90",
    tagline: "Bespoke designer residences with private fashion boutiques",
  },
  {
    id: 5,
    code: "MA330",
    orgId: "MA330",
    name: "Matcha Tea",
    industry: "Hotel & Hospitality",
    status: "Active",
    description: "Premium hospitality & cafe franchise",
    date: "9/29/2026",
    location: "Zen Tea Garden Sanctuary",
    heroImage: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=2560&q=90",
    tagline: "Japanese-inspired Zen architecture & private artisanal tea pavilions",
  },
];

interface BranchContextType {
  currentBranch: Branch;
  branches: Branch[];
  switchBranch: (code: string) => void;
}

const BranchContext = createContext<BranchContextType>({
  currentBranch: BRANCHES[0],
  branches: BRANCHES,
  switchBranch: () => {},
});

export function BranchProvider({ children }: { children: React.ReactNode }) {
  const [currentBranch, setCurrentBranch] = useState<Branch>(() => {
    // Check URL query param first
    try {
      const params = new URLSearchParams(window.location.search);
      const urlBranch = params.get("branch") || params.get("orgId") || params.get("org");
      if (urlBranch) {
        const found = BRANCHES.find(
          (b) => b.code.toLowerCase() === urlBranch.toLowerCase() || b.name.toLowerCase().includes(urlBranch.toLowerCase())
        );
        if (found) return found;
      }
    } catch {}

    // Check localStorage
    try {
      const saved = localStorage.getItem("hotel_active_branch_code");
      if (saved) {
        const found = BRANCHES.find((b) => b.code === saved);
        if (found) return found;
      }
    } catch {}

    return BRANCHES[0]; // Default to Ajmer Branch
  });

  const switchBranch = (code: string) => {
    const clean = code.replace("#", "").trim();
    const found = BRANCHES.find(
      (b) => b.code.toLowerCase() === clean.toLowerCase() || b.name.toLowerCase().includes(clean.toLowerCase())
    );
    if (found) {
      setCurrentBranch(found);
      try {
        localStorage.setItem("hotel_active_branch_code", found.code);
        sessionStorage.setItem("hotel_active_branch_code", found.code);
        // Sync URL query param without reload
        const url = new URL(window.location.href);
        url.searchParams.set("branch", found.code);
        window.history.replaceState({}, "", url.toString());
      } catch {}

      window.dispatchEvent(new CustomEvent("hotel_branch_changed", { detail: found }));
      showSuccess(`Switched to ${found.name} (#${found.code})!`);
    }
  };

  useEffect(() => {
    const handleEvent = (e: any) => {
      if (e.detail && e.detail.code) {
        const found = BRANCHES.find((b) => b.code === e.detail.code);
        if (found) setCurrentBranch(found);
      }
    };
    window.addEventListener("hotel_branch_changed", handleEvent);
    return () => window.removeEventListener("hotel_branch_changed", handleEvent);
  }, []);

  return (
    <BranchContext.Provider value={{ currentBranch, branches: BRANCHES, switchBranch }}>
      {children}
    </BranchContext.Provider>
  );
}

export function useBranch() {
  return useContext(BranchContext);
}
