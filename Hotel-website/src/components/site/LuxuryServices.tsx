import React, { useState } from "react";
import {
  Sparkles,
  Waves,
  Utensils,
  Wine,
  Compass,
  Clock,
  ShieldCheck,
  Check,
  ArrowRight,
  Heart,
  Calendar,
  Coffee,
  Ship,
  Plane,
  Car,
  GlassWater,
} from "lucide-react";
import { showSuccess } from "../../utils/toast";
import EnquiryModal from "./EnquiryModal";

export interface ResortService {
  id: string;
  category: "spa" | "dining" | "transport" | "concierge" | "events" | "wellness";
  title: string;
  tagline: string;
  description: string;
  image: string;
  hours: string;
  badge: string;
  perks: string[];
  priceInfo: string;
}

export const ALL_SERVICES: ResortService[] = [
  {
    id: "spa-hydro",
    category: "spa",
    title: "The Serenity Infinity Spa & Hydrotherapy",
    tagline: "Ancient Botanicals & Vitality Pools",
    description: "Cliffside open-air vitality thermal pools, Ayurvedic herbal warm compresses, Himalayan pink salt saunas, and twilight sound bath meditation.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    hours: "08:00 — 21:00 Daily",
    badge: "Signature Wellness",
    perks: [
      "Vitality thermal hydro circuits",
      "Organic botanical body polishes",
      "Aromatherapy hot stone rituals",
      "Private cliff-edge soaking tubs",
    ],
    priceInfo: "From ₹6,500 / session",
  },
  {
    id: "private-dining",
    category: "dining",
    title: "Sandbank & Cliff-Edge Private Dining",
    tagline: "Seven-Course Michelin Gastronomy",
    description: "A private starlight table set directly over tidal sands or limestone cliffs. Handcrafted degustation menus paired with rare Grand Cru vintages.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    hours: "18:30 — 23:00 Evening",
    badge: "Culinary Odyssey",
    perks: [
      "Dedicated Michelin-trained chef",
      "Personal sommelier pairing",
      "Custom seafood & organic menu",
      "Beachfire & starlight musicians",
    ],
    priceInfo: "From ₹12,000 / couple",
  },
  {
    id: "yacht-charters",
    category: "marine" as any,
    title: "Bespoke Yacht & Seaplane Charters",
    tagline: "Private Archipelago Expeditions",
    description: "Handcrafted 48ft luxury catamaran cruises and private twin-otter seaplane transfers directly into our emerald lagoon sanctuary.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    hours: "Sunrise to Sunset Charters",
    badge: "VIP Maritime",
    perks: [
      "Private certified captain & crew",
      "Secret coral lagoon anchorages",
      "Snorkeling & scuba gear included",
      "Dom Pérignon onboard service",
    ],
    priceInfo: "From ₹28,000 / half-day",
  },
  {
    id: "butler-service",
    category: "concierge",
    title: "24/7 Starlight Butler & Concierge",
    tagline: "Invisible, Intuitive Hospitality",
    description: "Personalized unpack and pack services, wardrobe pressing, custom tea rituals, and dedicated orchestrators for any spontaneous whim.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    hours: "24 Hours Continuous",
    badge: "Bespoke Service",
    perks: [
      "Personal point-of-contact",
      "In-suite cocktail preparation",
      "Priority dining & spa reservations",
      "Custom milestone celebrations",
    ],
    priceInfo: "Complimentary for all suites",
  },
  {
    id: "yoga-wellness",
    category: "wellness",
    title: "Sunrise Seaside Yoga & Mindfulness",
    tagline: "Mind, Body & Pranic Harmony",
    description: "Daily dawn yoga classes on floating teak pavilions, Tibetan singing bowl sound healing, and personalized functional fitness training.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
    hours: "06:30 — 10:00 Morning",
    badge: "Mindful Living",
    perks: [
      "Certified Ashtanga masters",
      "Ocean-breeze teak platform",
      "Chakra alignment sound baths",
      "Complimentary cold-pressed juices",
    ],
    priceInfo: "Complimentary morning sessions",
  },
  {
    id: "beach-club",
    category: "spa",
    title: "The Azure Infinity Beach Club",
    tagline: "Sun-Drenched Oceanfront Cabanas",
    description: "Tiered infinity pools spilling into the turquoise sea, plush daybeds, ambient sunset acoustic DJs, and poolside tropical mixology.",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
    hours: "09:00 — 22:00 Daily",
    badge: "Poolside Sanctuary",
    perks: [
      "Reserved plush private cabanas",
      "Complimentary evian misting",
      "Seaside raw bar & sushi service",
      "Sunset champagne sabrage",
    ],
    priceInfo: "Included with suite reservation",
  },
  {
    id: "destination-events",
    category: "events",
    title: "Bespoke Destination Weddings & Galas",
    tagline: "Unforgettable Milestone Celebrations",
    description: "Exchange vows on a private overwater glass runway or host an intimate gala under lanterns and palm canopies with bespoke banquet design.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    hours: "Custom Event Curations",
    badge: "Milestones",
    perks: [
      "Full private island buyout option",
      "Dedicated master event designer",
      "Grand floral installations",
      "Fireworks & custom entertainment",
    ],
    priceInfo: "Tailored by Proposal",
  },
  {
    id: "vip-chauffeur",
    category: "transport",
    title: "VIP Chauffeur & Exotic Fleet",
    tagline: "Door-to-Door Seamless Luxury",
    description: "Airport tarmac greeting, private customs clearance assistance, and seamless transfers in our bespoke fleet of Range Rover and Mercedes Maybach vehicles.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    hours: "24/7 on Demand",
    badge: "Tarmac-to-Suite",
    perks: [
      "Direct airport tarmac reception",
      "In-cabin Wi-Fi & refreshments",
      "Child safety seats on request",
      "Baggage concierge logistics",
    ],
    priceInfo: "From ₹4,500 / transfer",
  },
];

export default function LuxuryServices() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<ResortService | null>(null);

  const filteredServices = ALL_SERVICES.filter((s) => {
    if (activeCategory === "all") return true;
    return s.category === activeCategory;
  });

  return (
    <section id="services" className="bg-[#F8F9FA] py-24 sm:py-32 px-5 sm:px-12 font-sans border-t border-slate-200/80 scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200/80">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5B46B6]/10 px-3.5 py-1 text-xs font-semibold text-[#5B46B6] uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Comprehensive Resort Offerings</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-slate-900 tracking-tight leading-tight">
              All Services & Bespoke Amenities
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl font-sans">
              From holistic spa sanctuaries and private island charters to 24/7 starlight butlers, explore every privilege crafted for your absolute indulgence.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>Showing</span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-slate-800 font-bold">
              {filteredServices.length} of {ALL_SERVICES.length} Services
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: "all", label: "All Services" },
            { id: "spa", label: "Spa & Thermal Wellness" },
            { id: "dining", label: "Culinary & Private Dining" },
            { id: "marine", label: "Marine & Yacht Charters" },
            { id: "concierge", label: "Bespoke Butler" },
            { id: "wellness", label: "Yoga & Fitness" },
            { id: "events", label: "Weddings & Galas" },
            { id: "transport", label: "Chauffeur & Transfers" },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#5B46B6] text-white shadow-md scale-102"
                  : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/70"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid (All 8 luxury offerings) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((svc) => (
            <div
              key={svc.id}
              className="group relative flex flex-col justify-between rounded-3xl bg-white overflow-hidden shadow-sm border border-slate-200/80 hover:shadow-xl hover:border-[#5B46B6]/30 transition-all duration-300"
            >
              <div>
                {/* Image */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-white/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-900 shadow-sm">
                      {svc.badge}
                    </span>
                  </div>

                  {/* Hours */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-[11px] font-medium drop-shadow-md">
                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                    <span>{svc.hours}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 space-y-3">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#5B46B6]">
                      {svc.tagline}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-slate-900 group-hover:text-[#5B46B6] transition-colors mt-0.5 line-clamp-1">
                      {svc.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-sans">
                    {svc.description}
                  </p>

                  {/* Perks list */}
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
                    {svc.perks.slice(0, 3).map((perk, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-1.5">
                        <Check className="h-3 w-3 text-emerald-600 mt-0.5 shrink-0" />
                        <span className="truncate">{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{svc.priceInfo}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#5B46B6] hover:bg-[#4A379B] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all cursor-pointer active:scale-95"
                  >
                    <span>Reserve</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reservation / Enquiry Modal */}
      {selectedService && (
        <EnquiryModal
          onClose={() => setSelectedService(null)}
          defaultDestination={selectedService.title}
        />
      )}
    </section>
  );
}
