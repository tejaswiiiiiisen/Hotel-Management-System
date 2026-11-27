import React, { useEffect } from "react";
import { X, Sparkles, Gift, Heart, ArrowRight, ShieldCheck, Check } from "lucide-react";
import { showSuccess } from "../../utils/toast";

interface ExclusiveOffersModalProps {
  onClose: () => void;
  onSelectOffer?: (offerName: string) => void;
}

const OFFERS = [
  {
    id: "honeymoon",
    badge: "Most Requested",
    title: "Eternal Romance & Honeymoon Sanctuary",
    tagline: "4+ Nights in Oceanfront Villa",
    discount: "30% Privilege",
    perks: [
      "Daily floating Moët champagne breakfast in private pool",
      "Sunset mahogany catamaran cruise with private chef",
      "90-min couple's bespoke Ayurvedic hydrotherapy",
      "VIP seaplane transfers both ways",
    ],
    code: "HONEYMOON30",
  },
  {
    id: "extended",
    badge: "Extended Escape",
    title: "Tropical Sanctuary Extended Stay",
    tagline: "Stay 5 Nights, Enjoy 6th Complimentary",
    discount: "Complimentary Night",
    perks: [
      "Complimentary gourmet dinner at cliff-edge pavilion",
      "Unlimited access to thermal vitality spa & saunas",
      "Dedicated 24/7 starlight private butler",
      "Complimentary scuba diving & reef excursion",
    ],
    code: "STAY5PAY4",
  },
  {
    id: "wellness",
    badge: "Holistic Health",
    title: "Mind, Body & Rejuvenation Retreat",
    tagline: "Comprehensive 7-Day Wellness Journey",
    discount: "₹15,000 Resort Credit",
    perks: [
      "Personalized nutrition consultation & organic tasting menu",
      "Sunrise seaside yoga & mindfulness meditation sessions",
      "Daily restorative hot-stone massage rituals",
      "Exclusive hydrotherapy thermal circuit access",
    ],
    code: "WELLNESSVIP",
  },
];

export default function ExclusiveOffersModal({ onClose, onSelectOffer }: ExclusiveOffersModalProps) {
  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, []);

  const handleApply = (code: string, title: string) => {
    try {
      sessionStorage.setItem("applied_promo_code", code);
    } catch {}
    showSuccess(`Applied Promo Code "${code}" for ${title}!`);
    if (onSelectOffer) onSelectOffer(title);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#F8F9FA] text-slate-800 shadow-[0_25px_60px_rgba(0,0,0,0.3)] border border-white/50 p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200/80 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#5B46B6]/10 px-3 py-1 text-xs font-semibold text-[#5B46B6]">
              <Gift className="h-3.5 w-3.5" />
              <span>Exclusive Seasonal Privileges</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-slate-900 tracking-wide pt-1">
              Honeymoon & Signature Retreats
            </h2>
            <p className="text-sm text-slate-500 font-sans">
              Handcrafted packages designed for extraordinary milestone escapes.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/70 text-slate-600 hover:bg-slate-300 hover:text-slate-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Packages Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="relative flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm border border-slate-200/70 hover:shadow-xl hover:border-[#5B46B6]/40 transition-all duration-300 group"
            >
              <div>
                <span className="inline-block rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-700">
                  {offer.badge}
                </span>

                <h3 className="font-serif text-xl font-normal text-slate-900 mt-3 group-hover:text-[#5B46B6] transition-colors leading-tight">
                  {offer.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 font-sans">{offer.tagline}</p>

                <div className="mt-4 rounded-xl bg-slate-50 p-3 border border-slate-100">
                  <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-medium">Privilege Value</span>
                  <span className="font-serif text-2xl font-bold text-[#5B46B6]">{offer.discount}</span>
                </div>

                <ul className="mt-5 space-y-2.5 text-xs text-slate-600 font-sans">
                  {offer.perks.map((perk, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-slate-500 tracking-wider">
                  {offer.code}
                </span>
                <button
                  type="button"
                  onClick={() => handleApply(offer.code, offer.title)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#5B46B6] px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-[#4A379B] transition-all cursor-pointer"
                >
                  <span>Claim</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Guarantee */}
        <div className="mt-8 rounded-2xl bg-[#5B46B6]/5 p-4 flex items-center justify-between flex-wrap gap-3 border border-[#5B46B6]/10 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#5B46B6]" />
            <span>Guaranteed Best Rate direct booking privilege with flexible cancellations.</span>
          </div>
          <span className="font-medium text-[#5B46B6]">Inquiries: concierge@hotel.com</span>
        </div>
      </div>
    </div>
  );
}
