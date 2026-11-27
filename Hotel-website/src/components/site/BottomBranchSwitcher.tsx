import React, { useState, useEffect, useRef } from "react";
import {
  Building2,
  ChevronUp,
  ChevronDown,
  Check,
  Calendar,
  Sparkles,
  ExternalLink,
  X,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { useBranch, Branch } from "../../context/BranchContext";

export default function BottomBranchSwitcher() {
  const { currentBranch, branches, switchBranch } = useBranch();
  const [isOpen, setIsOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Close sheet on outside click
  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleSelect = (branch: Branch) => {
    switchBranch(branch.code);
    setIsOpen(false);
  };

  // Listen to open event from hero badge or other triggers if needed
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("hotel_open_branch_switcher", handleOpen);
    return () => window.removeEventListener("hotel_open_branch_switcher", handleOpen);
  }, []);

  return (
    <>
      {/* 1. FLOATING BOTTOM LAUNCHER PILL - HIDDEN AS REQUESTED */}

      {/* 2. BOTTOM MODAL / DRAWER WITH ALL 5 BRANCHES */}
      {isOpen && (
        <div className="fixed inset-0 z-[1200] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-md p-0 sm:p-4 animate-in fade-in duration-200">
          <div
            ref={sheetRef}
            className="relative w-full max-w-5xl rounded-t-3xl sm:rounded-3xl bg-[#F8F9FA] text-slate-800 shadow-[0_30px_70px_rgba(0,0,0,0.4)] border border-white/60 p-5 sm:p-8 max-h-[88vh] overflow-y-auto animate-in slide-in-from-bottom-6 duration-300 font-sans"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#5B46B6]/10 px-3 py-1 text-xs font-semibold text-[#5B46B6]">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>Multi-Property Network</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-slate-900 tracking-wide">
                  Select Hotel Property / Branch
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-sans">
                  Choose a branch below. The website will dynamically switch to that property with its dedicated live inventory and room roster.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200/80 text-slate-600 hover:bg-slate-300 hover:text-slate-900 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 5 Branches Grid (Matches User Format!) */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {branches.map((b) => {
                const isSelected = currentBranch.code === b.code;
                return (
                  <div
                    key={b.code}
                    onClick={() => handleSelect(b)}
                    className={`group relative flex flex-col justify-between rounded-2xl p-5 border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "bg-white border-[#5B46B6] shadow-[0_10px_30px_rgba(91,70,182,0.18)] ring-2 ring-[#5B46B6]/20"
                        : "bg-white/80 hover:bg-white border-slate-200/80 hover:border-[#5B46B6]/40 hover:shadow-md"
                    }`}
                  >
                    <div>
                      {/* Top Row: Building Icon, Code, Status */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl">🏢</span>
                          <div>
                            <h3 className="font-serif text-lg font-bold text-slate-900 group-hover:text-[#5B46B6] transition-colors">
                              {b.name}
                            </h3>
                            <span className="font-mono text-xs font-bold text-[#5B46B6]">
                              #{b.code}
                            </span>
                          </div>
                        </div>

                        {/* Active Badge */}
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {b.status}
                        </span>
                      </div>

                      {/* Industry Tag */}
                      <div className="mt-3">
                        <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                          {b.industry}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mt-2.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {b.description}
                      </p>

                      {/* Location */}
                      <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-400">
                        <MapPin className="h-3 w-3 shrink-0 text-[#5B46B6]" />
                        <span className="truncate">{b.location}</span>
                      </div>
                    </div>

                    {/* Bottom Row: Date & Action */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Calendar className="h-3 w-3" />
                        <span>{b.date}</span>
                      </div>

                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 font-bold text-[#5B46B6] text-xs">
                          <Check className="h-3.5 w-3.5" />
                          <span>Active Website</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-500 group-hover:text-[#5B46B6] text-xs transition-colors">
                          <span>Switch to this</span>
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Note */}
            <div className="mt-6 rounded-2xl bg-[#5B46B6]/5 p-3.5 flex items-center justify-between flex-wrap gap-2 text-xs text-slate-600 border border-[#5B46B6]/10">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#5B46B6] shrink-0" />
                <span>
                  Currently browsing: <strong>{currentBranch.name} (#{currentBranch.code})</strong>. Only rooms belonging to this property will be shown.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="font-bold text-[#5B46B6] hover:underline cursor-pointer"
              >
                Close Switcher
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
