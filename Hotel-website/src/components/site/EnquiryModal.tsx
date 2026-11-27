import React, { useState, useEffect } from "react";
import { X, Send, MapPin, Calendar, Users, Sparkles, Phone, Mail, CheckCircle2 } from "lucide-react";
import { showSuccess } from "../../utils/toast";
import { DESTINATIONS } from "../../context/DestinationContext";

interface EnquiryModalProps {
  onClose: () => void;
  defaultDestination?: string;
  defaultCheckIn?: string;
  defaultCheckOut?: string;
  defaultGuests?: string;
}

export default function EnquiryModal({
  onClose,
  defaultDestination = "Krabi Sanctuary, Thailand",
  defaultCheckIn = "29 Sept 2026",
  defaultCheckOut = "01 Oct 2026",
  defaultGuests = "2 Adults",
}: EnquiryModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState(defaultDestination);
  const [suiteType, setSuiteType] = useState("Oceanfront Pool Villa");
  const [specialRequests, setSpecialRequests] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setSubmitted(true);
    showSuccess("Enquiry dispatched to Head Concierge! We will contact you within 15 minutes.");
    setTimeout(() => {
      onClose();
    }, 2200);
  };

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl bg-[#F8F9FA] text-slate-800 shadow-[0_25px_60px_rgba(0,0,0,0.3)] border border-white/60 p-6 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-200/70 text-slate-600 hover:bg-slate-300 hover:text-slate-900 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="font-serif text-3xl font-normal text-slate-900">
              Enquiry Received with Pleasure
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto font-sans">
              Thank you, <span className="font-semibold text-slate-900">{name}</span>. Our private resort concierge has received your stay specifications for <span className="font-semibold text-[#5B46B6]">{destination}</span> and is curating your bespoke itinerary.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5B46B6]/10 px-3 py-1 text-xs font-semibold text-[#5B46B6]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Bespoke Concierge Booking</span>
              </span>
              <h2 className="font-serif text-3xl font-normal text-slate-900 tracking-wide mt-2">
                Curate Your Sanctuary Stay
              </h2>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                Our reservation specialists will prepare custom rates and tailored privileges.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Lord / Lady / Dr. Alexander Sterling"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#5B46B6] focus:outline-none focus:ring-1 focus:ring-[#5B46B6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="alexander@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#5B46B6] focus:outline-none focus:ring-1 focus:ring-[#5B46B6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Phone / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#5B46B6] focus:outline-none focus:ring-1 focus:ring-[#5B46B6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Destination</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#5B46B6] focus:outline-none focus:ring-1 focus:ring-[#5B46B6]"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Preferred Suite</label>
                <select
                  value={suiteType}
                  onChange={(e) => setSuiteType(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#5B46B6] focus:outline-none focus:ring-1 focus:ring-[#5B46B6]"
                >
                  <option value="Oceanfront Pool Villa">Oceanfront Pool Villa (₹38,500/nt)</option>
                  <option value="Royal Canopy Suite">Royal Canopy Suite (₹52,000/nt)</option>
                  <option value="Lagoon Sunset Pavilion">Lagoon Sunset Pavilion (₹44,000/nt)</option>
                  <option value="Master Presidential Compound">Master Presidential Compound</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Estimated Stay</label>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-700">
                  <Calendar className="h-4 w-4 text-[#5B46B6]" />
                  <span>{defaultCheckIn} — {defaultCheckOut} ({defaultGuests})</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Special Preferences / Requests</label>
              <textarea
                rows={3}
                placeholder="Private seaplane charter, dietary preferences, honeymoon arrangements, late arrival..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#5B46B6] focus:outline-none focus:ring-1 focus:ring-[#5B46B6]"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#5B46B6] py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#4A379B] transition-all cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Submit Bespoke Enquiry</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
