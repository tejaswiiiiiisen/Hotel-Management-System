import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Send, MapPin, Phone, Mail, ShieldCheck, ArrowUp, Sparkles, Check } from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { showSuccess } from "../../utils/toast";

export default function LuxuryFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    showSuccess("Privilege Newsletter confirmed. Welcome to the Sanctuary Circle.");
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#10141D] text-white pt-24 pb-16 font-sans overflow-hidden border-t border-white/10">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[800px] rounded-full bg-[#5B46B6]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-12">
        {/* Newsletter Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pb-16 border-b border-white/10 items-center">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5 text-[#5B46B6]" />
              <span>Privileged Correspondence</span>
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-wide">
              Join the Hotel Sanctuary Circle
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 font-sans max-w-md">
              Receive secret villa unveilings, private seasonal invitations, and bespoke culinary previews.
            </p>
          </div>

          <div>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-2xl bg-white/10 p-4 border border-emerald-500/30 text-emerald-300 text-sm">
                <Check className="h-5 w-5 text-emerald-400 shrink-0" />
                <span>Thank you. Your personal invitation will arrive in your inbox shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-full bg-white/10 backdrop-blur-md px-6 py-3.5 text-sm text-white placeholder:text-slate-400 border border-white/15 focus:outline-none focus:border-[#5B46B6] focus:ring-1 focus:ring-[#5B46B6]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#5B46B6] hover:bg-[#4A379B] px-8 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
                >
                  <span>Subscribe</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4-Column Structured Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-white/10 text-xs sm:text-sm">
          {/* Brand Info */}
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-normal text-white">Hotel</h2>
            <p className="text-slate-400 leading-relaxed font-sans text-xs">
              An architectural collection of ultra-luxury tropical sanctuaries dedicated to privacy, nature immersion, and mindful serenity.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-[#5B46B6] text-white transition-all"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-[#5B46B6] text-white transition-all"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Sanctuaries */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-normal tracking-wide text-white uppercase">Sanctuaries</h4>
            <ul className="space-y-2 text-slate-400 font-sans text-xs">
              <li><Link to="/rooms" className="hover:text-white transition-colors">Krabi Sanctuary, Thailand</Link></li>
              <li><Link to="/rooms" className="hover:text-white transition-colors">Ubud Jungle Villas, Bali</Link></li>
              <li><Link to="/rooms" className="hover:text-white transition-colors">Udaipur Lake Palace, India</Link></li>
              <li><Link to="/rooms" className="hover:text-white transition-colors">Baa Atoll Overwater, Maldives</Link></li>
              <li><Link to="/rooms" className="hover:text-white transition-colors">Private Island Charters</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-normal tracking-wide text-white uppercase">Resort Life</h4>
            <ul className="space-y-2 text-slate-400 font-sans text-xs">
              <li><Link to="/services" className="hover:text-white transition-colors">Holistic Wellness & Spa</Link></li>
              <li><Link to="/experiences" className="hover:text-white transition-colors">Michelin-Inspired Dining</Link></li>
              <li><Link to="/experiences" className="hover:text-white transition-colors">Coral Excursions & Catamarans</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Environmental Charter</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Careers & Concierge</Link></li>
            </ul>
          </div>

          {/* Concierge Contact */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-normal tracking-wide text-white uppercase">Concierge Desk</h4>
            <div className="space-y-2 text-slate-400 font-sans text-xs leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#5B46B6] shrink-0 mt-0.5" />
                <span>Phra Nang Cape, 81000 Krabi, Thailand</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#5B46B6] shrink-0" />
                <span>+66 75 889 000 / +91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#5B46B6] shrink-0" />
                <span>concierge@hotel.com</span>
              </div>
              <div className="pt-2 text-[11px] text-slate-500">
                24/7 Starlight Concierge & Private Jet Coordination
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
          <div>
            © {new Date().getFullYear()} Hotel Resorts & Sanctuaries Worldwide. All privileges reserved.
          </div>

          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">Privacy Charter</Link>
            <Link to="/about" className="hover:text-white transition-colors">Terms of Stay</Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#5B46B6] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
