import React, { useState, useRef, useEffect } from "react";
import {
  MapPin,
  Calendar as CalendarIcon,
  Users,
  Gift,
  CalendarCheck,
  ChevronDown,
  Plus,
  Minus,
  Check,
  Sparkles,
} from "lucide-react";
import { useDestination, DESTINATIONS } from "../../context/DestinationContext";
import { showSuccess, showInfo } from "../../utils/toast";
import ExclusiveOffersModal from "./ExclusiveOffersModal";
import EnquiryModal from "./EnquiryModal";
import BookingModal from "./BookingModal";
import SchedulerModal from "./SchedulerModal";

interface LuxuryBookingDockProps {
  className?: string;
  onBookClick?: () => void;
}

export default function LuxuryBookingDock({ className = "", onBookClick }: LuxuryBookingDockProps) {
  const { destination, selectDestinationById } = useDestination();

  // Modals
  const [offersModalOpen, setOffersModalOpen] = useState(false);
  const [schedulerModalOpen, setSchedulerModalOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  // Dropdowns / Popovers
  const [destinationOpen, setDestinationOpen] = useState(false);
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [checkOutOpen, setCheckOutOpen] = useState(false);
  const [guestsOpen, setGuestsOpen] = useState(false);

  // States
  const [checkInDate, setCheckInDate] = useState("29 Sept 2026");
  const [checkOutDate, setCheckOutDate] = useState("01 Oct 2026");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const destinationRef = useRef<HTMLDivElement>(null);
  const guestsRef = useRef<HTMLDivElement>(null);
  const checkInRef = useRef<HTMLDivElement>(null);
  const checkOutRef = useRef<HTMLDivElement>(null);

  // Close popovers on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (destinationRef.current && !destinationRef.current.contains(e.target as Node)) {
        setDestinationOpen(false);
      }
      if (guestsRef.current && !guestsRef.current.contains(e.target as Node)) {
        setGuestsOpen(false);
      }
      if (checkInRef.current && !checkInRef.current.contains(e.target as Node)) {
        setCheckInOpen(false);
      }
      if (checkOutRef.current && !checkOutRef.current.contains(e.target as Node)) {
        setCheckOutOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const totalGuestsText =
    adults === 0 && children === 0
      ? "Add persons"
      : `${adults} Adult${adults !== 1 ? "s" : ""}${children > 0 ? `, ${children} Child${children !== 1 ? "ren" : ""}` : ""}`;

  const handleDestinationSelect = (id: string, name: string) => {
    selectDestinationById(id);
    setDestinationOpen(false);
    showSuccess(`Destination changed to ${name}!`);
  };

  const handleBookClick = () => {
    if (onBookClick) {
      onBookClick();
    } else {
      setBookingModalOpen(true);
    }
  };

  return (
    <>
      <div
        className={`w-full max-w-6xl mx-auto px-4 flex items-center justify-center gap-2.5 sm:gap-4 transition-all duration-300 ${className}`}
      >
        {/* LEFT BUTTON: Gift icon (#5B46B6) */}
        <button
          type="button"
          onClick={() => setOffersModalOpen(true)}
          title="Exclusive Offers & Honeymoon Packages"
          aria-label="Exclusive Offers & Honeymoon Packages"
          className="group relative flex h-11 w-11 sm:h-[52px] sm:w-[52px] shrink-0 items-center justify-center rounded-full bg-[#5B46B6] text-white shadow-[0_10px_25px_rgba(91,70,182,0.35)] hover:bg-[#4A379B] hover:shadow-[0_12px_30px_rgba(91,70,182,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <Gift className="h-5 w-5 sm:h-6 sm:w-6 transition-transform group-hover:rotate-12" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
        </button>

        {/* CENTER PILL CONTAINER */}
        <div className="relative flex-1 max-w-4xl rounded-full bg-white px-2 py-1.5 sm:px-4 sm:py-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100 flex items-center justify-between gap-1 sm:gap-2">
          {/* 1. DESTINATION SEGMENT */}
          <div ref={destinationRef} className="relative flex-1 min-w-[120px] sm:min-w-[170px]">
            <button
              type="button"
              onClick={() => {
                setDestinationOpen(!destinationOpen);
                setGuestsOpen(false);
                setCheckInOpen(false);
                setCheckOutOpen(false);
              }}
              className="w-full flex items-center gap-2 sm:gap-2.5 px-2.5 py-1.5 sm:px-3 sm:py-2 text-left rounded-full hover:bg-slate-50 transition-colors cursor-pointer group"
            >
              <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-[#5B46B6]/10 text-[#5B46B6]">
                <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Destination
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-800 truncate">
                  {destination.name.split(",")[0]}
                </span>
              </div>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                  destinationOpen ? "rotate-180 text-[#5B46B6]" : ""
                }`}
              />
            </button>

            {/* Destination Dropdown */}
            {destinationOpen && (
              <div className="absolute left-0 bottom-full mb-3 z-50 w-72 rounded-2xl bg-white p-2 shadow-[0_15px_40px_rgba(0,0,0,0.18)] border border-slate-100 animate-in fade-in slide-in-from-bottom-2 duration-200">
                <div className="px-3 py-1.5 border-b border-slate-100 mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5B46B6]">
                    Select Sanctuary
                  </span>
                </div>
                {DESTINATIONS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleDestinationSelect(d.id, d.name)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs transition-all ${
                      destination.id === d.id
                        ? "bg-[#5B46B6]/10 text-[#5B46B6] font-semibold"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <div>
                      <span className="block font-medium">{d.name}</span>
                      <span className="block text-[10px] text-slate-400">{d.location}</span>
                    </div>
                    {destination.id === d.id && <Check className="h-4 w-4 text-[#5B46B6]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="h-7 w-[1px] bg-slate-200 hidden sm:block shrink-0" />

          {/* 2. CHECK-IN SEGMENT */}
          <div ref={checkInRef} className="relative flex-1 min-w-[95px] sm:min-w-[125px]">
            <button
              type="button"
              onClick={() => {
                setCheckInOpen(!checkInOpen);
                setCheckOutOpen(false);
                setDestinationOpen(false);
                setGuestsOpen(false);
              }}
              className="w-full flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 sm:px-3 sm:py-2 text-left rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                  <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Check-in
                  </span>
                </div>
                <span className="block text-xs sm:text-sm font-semibold text-slate-800 truncate">
                  {checkInDate}
                </span>
              </div>
            </button>

            {/* Interactive Date Picker Dropdown */}
            {checkInOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 z-50 w-64 rounded-2xl bg-white p-3 shadow-[0_15px_40px_rgba(0,0,0,0.18)] border border-slate-100 animate-in fade-in slide-in-from-bottom-2 duration-200">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
                  Select Check-in Date
                </span>
                <input
                  type="date"
                  defaultValue="2026-09-29"
                  onChange={(e) => {
                    if (e.target.value) {
                      const d = new Date(e.target.value);
                      const formatted = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
                      setCheckInDate(formatted);
                      setCheckInOpen(false);
                    }
                  }}
                  className="w-full rounded-xl border border-slate-200 p-2 text-sm text-slate-800 focus:border-[#5B46B6] focus:outline-none"
                />
              </div>
            )}
          </div>

          <div className="h-7 w-[1px] bg-slate-200 hidden sm:block shrink-0" />

          {/* 3. CHECK-OUT SEGMENT */}
          <div ref={checkOutRef} className="relative flex-1 min-w-[95px] sm:min-w-[125px]">
            <button
              type="button"
              onClick={() => {
                setCheckOutOpen(!checkOutOpen);
                setCheckInOpen(false);
                setDestinationOpen(false);
                setGuestsOpen(false);
              }}
              className="w-full flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 sm:px-3 sm:py-2 text-left rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="min-w-0 flex-1">
                <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Check-out
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-800 truncate">
                  {checkOutDate}
                </span>
              </div>
            </button>

            {/* Interactive Date Picker Dropdown */}
            {checkOutOutDropdown(checkOutOpen, (val) => {
              setCheckOutDate(val);
              setCheckOutOpen(false);
            })}
          </div>

          <div className="h-7 w-[1px] bg-slate-200 hidden sm:block shrink-0" />

          {/* 4. GUESTS SEGMENT */}
          <div ref={guestsRef} className="relative flex-1 min-w-[100px] sm:min-w-[130px]">
            <button
              type="button"
              onClick={() => {
                setGuestsOpen(!guestsOpen);
                setDestinationOpen(false);
                setCheckInOpen(false);
                setCheckOutOpen(false);
              }}
              className="w-full flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 sm:px-3 sm:py-2 text-left rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="min-w-0 flex-1">
                <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Guests
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-800 truncate">
                  {totalGuestsText}
                </span>
              </div>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                  guestsOpen ? "rotate-180 text-[#5B46B6]" : ""
                }`}
              />
            </button>

            {/* Guests Popover Counter */}
            {guestsOpen && (
              <div className="absolute right-0 bottom-full mb-3 z-50 w-64 rounded-2xl bg-white p-4 shadow-[0_15px_40px_rgba(0,0,0,0.18)] border border-slate-100 animate-in fade-in slide-in-from-bottom-2 duration-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-semibold text-slate-800">Adults</span>
                    <span className="block text-[10px] text-slate-400">Ages 13 or above</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={adults <= 1}
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-slate-800">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults(adults + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5B46B6]/10 text-[#5B46B6] hover:bg-[#5B46B6]/20"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <div>
                    <span className="block text-xs font-semibold text-slate-800">Children</span>
                    <span className="block text-[10px] text-slate-400">Ages 0 to 12</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={children <= 0}
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-slate-800">{children}</span>
                    <button
                      type="button"
                      onClick={() => setChildren(children + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5B46B6]/10 text-[#5B46B6] hover:bg-[#5B46B6]/20"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setGuestsOpen(false)}
                  className="w-full rounded-xl bg-[#5B46B6] py-2 text-xs font-semibold text-white hover:bg-[#4A379B]"
                >
                  Apply
                </button>
              </div>
            )}
          </div>

          {/* 5. ACTION BUTTONS: ENQUIRE & BOOK */}
          <div className="flex items-center gap-1.5 sm:gap-2 pl-1">
            <button
              type="button"
              onClick={() => setEnquiryModalOpen(true)}
              className="rounded-full bg-[#5B46B6] hover:bg-[#4A379B] px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:shadow-lg hover:scale-102 active:scale-98 transition-all cursor-pointer whitespace-nowrap"
            >
              Enquire
            </button>
            <button
              type="button"
              onClick={handleBookClick}
              className="rounded-full bg-[#5B46B6] hover:bg-[#4A379B] px-4 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:shadow-lg hover:scale-102 active:scale-98 transition-all cursor-pointer whitespace-nowrap"
            >
              Book
            </button>
          </div>
        </div>

        {/* RIGHT BUTTON: Calendar-Check icon (#5B46B6) */}
        <button
          type="button"
          onClick={() => setSchedulerModalOpen(true)}
          title="Quick Availability / My Bookings"
          aria-label="Quick Availability / My Bookings"
          className="group relative flex h-11 w-11 sm:h-[52px] sm:w-[52px] shrink-0 items-center justify-center rounded-full bg-[#5B46B6] text-white shadow-[0_10px_25px_rgba(91,70,182,0.35)] hover:bg-[#4A379B] hover:shadow-[0_12px_30px_rgba(91,70,182,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <CalendarCheck className="h-5 w-5 sm:h-6 sm:w-6 transition-transform group-hover:scale-110" />
        </button>
      </div>

      {/* MODALS */}
      {offersModalOpen && (
        <ExclusiveOffersModal onClose={() => setOffersModalOpen(false)} />
      )}

      {enquiryModalOpen && (
        <EnquiryModal
          onClose={() => setEnquiryModalOpen(false)}
          defaultDestination={destination.name}
          defaultCheckIn={checkInDate}
          defaultCheckOut={checkOutDate}
          defaultGuests={totalGuestsText}
        />
      )}

      {schedulerModalOpen && (
        <SchedulerModal onClose={() => setSchedulerModalOpen(false)} />
      )}

      {bookingModalOpen && (
        <BookingModal
          onClose={() => setBookingModalOpen(false)}
          initialCheckIn={checkInDate}
          initialCheckOut={checkOutDate}
          initialGuests={totalGuestsText}
          roomName={destination.name}
        />
      )}
    </>
  );
}

function checkOutOutDropdown(open: boolean, onSelect: (val: string) => void) {
  if (!open) return null;
  return (
    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 z-50 w-64 rounded-2xl bg-white p-3 shadow-[0_15px_40px_rgba(0,0,0,0.18)] border border-slate-100 animate-in fade-in slide-in-from-bottom-2 duration-200">
      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
        Select Check-out Date
      </span>
      <input
        type="date"
        defaultValue="2026-10-01"
        onChange={(e) => {
          if (e.target.value) {
            const d = new Date(e.target.value);
            const formatted = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
            onSelect(formatted);
          }
        }}
        className="w-full rounded-xl border border-slate-200 p-2 text-sm text-slate-800 focus:border-[#5B46B6] focus:outline-none"
      />
    </div>
  );
}
