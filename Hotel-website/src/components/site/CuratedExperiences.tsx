import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Waves, Utensils, Compass, Clock, ShieldCheck, Heart } from "lucide-react";
import BookingModal from "./BookingModal";

const EXPERIENCES = [
  {
    id: "spa",
    tagline: "Sanctuary Hydrotherapy",
    title: "The Serenity Infinity Spa & Thermal Baths",
    subtitle: "Ancient Himalayan salt rituals & cliffside open-air vitality pools",
    description:
      "Surrender to holistic revitalization surrounded by mist and limestone foliage. Our master therapists blend traditional Thai herbal compresses, Ayurvedic hot-stone oils, and sound-bath acoustics.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=85",
    features: ["Open-Air Hydro Circuit", "Himalayan Herbal Saunas", "Bespoke Aromatherapy", "Sunset Sound Baths"],
    time: "Daily • 08:00 — 21:00",
  },
  {
    id: "dining",
    tagline: "Culinary Odyssey",
    title: "Private Lagoon & Cliff-Edge Degustation",
    subtitle: "Michelin-inspired gastronomy by starlight over sea caves",
    description:
      "A seven-course culinary journey orchestrated exclusively for two. Savor line-caught Andaman seafood, organic farm harvests, and rare vintage cellar pairings served on private sandbanks or cliffside pavilions.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
    features: ["Private Sommelier", "Sandbank Candlelight Setup", "Seven-Course Degustation", "Starlight Fire Pit"],
    time: "Evening • 18:30 — 23:00",
  },
  {
    id: "excursions",
    tagline: "Maritime Exploration",
    title: "Bespoke Coral Reef & Mahogany Yacht Charters",
    subtitle: "Private catamaran voyages through hidden emerald lagoons",
    description:
      "Glide effortlessly through the UNESCO marine biosphere aboard our handcrafted 48-foot yacht. Encounter manta rays, secluded white sand atolls, and secret tidal caves inaccessible to ordinary vessels.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85",
    features: ["Private Certified Captain", "Secluded Atoll Anchorages", "Snorkel with Marine Biologist", "Onboard Champagne Service"],
    time: "Half / Full Day Expeditions",
  },
];

export default function CuratedExperiences() {
  const [activeBooking, setActiveBooking] = useState<string | null>(null);

  return (
    <section className="bg-white py-24 sm:py-32 px-5 sm:px-12 font-sans border-t border-slate-100">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5B46B6]/10 px-4 py-1.5 text-xs font-semibold text-[#5B46B6] uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Curated Wonders</span>
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-slate-900 tracking-tight leading-tight">
            Curated Experiences & Rejuvenation
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
            Beyond accommodation, discover unforgettable bespoke rituals crafted exclusively for our distinguished guests.
          </p>
        </div>

        {/* Split Editorial Showcase */}
        <div className="mt-20 space-y-24">
          {EXPERIENCES.map((exp, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={exp.id}
                className={`flex flex-col ${
                  isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
                } items-center gap-12 lg:gap-16`}
              >
                {/* Image Showcase */}
                <div className="w-full lg:w-1/2">
                  <div className="group relative h-80 sm:h-[450px] w-full rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                    
                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3.5 py-1 text-xs font-medium border border-white/20">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{exp.time}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="space-y-2">
                    <span className="block text-xs font-bold uppercase tracking-widest text-[#5B46B6]">
                      {exp.tagline}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-slate-900 leading-tight">
                      {exp.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-serif italic text-slate-500">
                      "{exp.subtitle}"
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                    {exp.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {exp.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5B46B6]/10 text-[#5B46B6]">
                          <Sparkles className="h-3 w-3" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="pt-4 flex items-center gap-4 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setActiveBooking(exp.title)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#5B46B6] hover:bg-[#4A379B] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <span>Reserve Experience</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <Link
                      to="/experiences"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#5B46B6] transition-colors"
                    >
                      <span>View Full Brochure</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeBooking && (
        <BookingModal
          onClose={() => setActiveBooking(null)}
          roomName={activeBooking}
          initialGuests="2 Guests"
          initialCheckIn="29 Sept 2026"
          initialCheckOut="01 Oct 2026"
        />
      )}
    </section>
  );
}
