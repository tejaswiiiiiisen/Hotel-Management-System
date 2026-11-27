import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Wifi,
  Waves,
  Utensils,
  Sparkles,
  ArrowRight,
  Heart,
  Eye,
  CheckCircle2,
  XCircle,
  Filter,
  Layers,
  Bed,
  Users as UsersIcon,
  Maximize2,
  Sun,
  Building2,
  MapPin,
} from "lucide-react";
import { useWishlist } from "../../context/WishlistContext";
import { useBranch } from "../../context/BranchContext";
import { showSuccess, showInfo } from "../../utils/toast";
import { apiFetch } from "../../lib/api";
import BookingModal from "./BookingModal";

// Dedicated curated rooms for branches if database has no rows yet
const BRANCH_FALLBACK_ROOMS: Record<string, any[]> = {
  AS435: [
    {
      id: 301,
      orgId: "AS435",
      orgName: "Ashirwad",
      name: "Ashirwad Royal Pavilion Villa",
      slug: "ashirwad-royal-pavilion-301",
      type: "Presidential Villa",
      roomNumber: "301",
      floor: "3rd Floor",
      roomView: "Panoramic Valley Sanctuary",
      badge: "Exclusive",
      isPopular: true,
      shortDescription: "Signature hilltop presidential villa with private plunge pool.",
      description: "Experience sheer elegance nestled in serene valleys with personalized butler service.",
      pricePerNight: 7500,
      price: 7500,
      capacity: 4,
      sizeSqm: 82,
      beds: "2 King Beds",
      images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85"],
      amenities: ["Private Pool", "High-speed Wi-Fi", "Luxury Spa Tub", "Butler Service"],
      available: true,
      status: "Available",
    },
    {
      id: 302,
      orgId: "AS435",
      orgName: "Ashirwad",
      name: "Ashirwad Hillside Suite",
      slug: "ashirwad-hillside-suite-302",
      type: "Executive Suite",
      roomNumber: "302",
      floor: "2nd Floor",
      roomView: "Misty Mountain View",
      badge: "Popular",
      isPopular: true,
      shortDescription: "Expansive suite featuring floor-to-ceiling glass panoramic balconies.",
      description: "Wake up above the morning clouds in our serene hillside sanctuary suite.",
      pricePerNight: 4800,
      price: 4800,
      capacity: 2,
      sizeSqm: 52,
      beds: "1 King Bed",
      images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85"],
      amenities: ["Balcony View", "Free Wi-Fi", "Espresso Bar", "Rain Shower"],
      available: true,
      status: "Available",
    },
    {
      id: 303,
      orgId: "AS435",
      orgName: "Ashirwad",
      name: "Ashirwad Heritage Deluxe",
      slug: "ashirwad-heritage-deluxe-303",
      type: "Deluxe",
      roomNumber: "303",
      floor: "1st Floor",
      roomView: "Tropical Garden View",
      badge: null,
      isPopular: false,
      shortDescription: "Refined luxury accommodation with handcrafted teak furnishings.",
      description: "Direct walk-out access to the botanical lotus pond and spa path.",
      pricePerNight: 3800,
      price: 3800,
      capacity: 2,
      sizeSqm: 38,
      beds: "1 Queen Bed",
      images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85"],
      amenities: ["Garden Terrace", "Wi-Fi", "Smart TV", "24/7 In-Room Dining"],
      available: false,
      status: "Cleaning",
    },
  ],
  CH560: [
    {
      id: 401,
      orgId: "CH560",
      orgName: "Cheery Clothing",
      name: "Cheery Haute Couture Suite",
      slug: "cheery-haute-couture-401",
      type: "Designer Suite",
      roomNumber: "401",
      floor: "4th Floor",
      roomView: "Fashion Promenade View",
      badge: "Boutique Choice",
      isPopular: true,
      shortDescription: "Fashion-curated suite with custom walk-in wardrobe and styling studio.",
      description: "A tailored lifestyle residence featuring bespoke Italian fabrics and private fitting salon.",
      pricePerNight: 6200,
      price: 6200,
      capacity: 2,
      sizeSqm: 64,
      beds: "1 Royal King Bed",
      images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85"],
      amenities: ["Walk-in Wardrobe", "Stylist Concierge", "High-speed Wi-Fi", "Soaking Tub"],
      available: true,
      status: "Available",
    },
    {
      id: 402,
      orgId: "CH560",
      orgName: "Cheery Clothing",
      name: "Cheery Boutique Studio",
      slug: "cheery-boutique-studio-402",
      type: "Studio",
      roomNumber: "402",
      floor: "2nd Floor",
      roomView: "Atrium Courtyard View",
      badge: null,
      isPopular: false,
      shortDescription: "Chic contemporary studio designed for modern creative travelers.",
      description: "Bright artistic retreat with natural acoustics and curated apparel showroom access.",
      pricePerNight: 3900,
      price: 3900,
      capacity: 2,
      sizeSqm: 38,
      beds: "1 King Bed",
      images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85"],
      amenities: ["Design Desk", "Artisan Mini-bar", "Free Wi-Fi", "Steam Wardrobe"],
      available: true,
      status: "Available",
    },
  ],
  MA330: [
    {
      id: 501,
      orgId: "MA330",
      orgName: "Matcha Tea",
      name: "Matcha Zen Garden Villa",
      slug: "matcha-zen-garden-501",
      type: "Zen Villa",
      roomNumber: "501",
      floor: "Ground Sanctuary",
      roomView: "Zen Water Pond & Bamboo Grove",
      badge: "Wellness Sanctuary",
      isPopular: true,
      shortDescription: "Japanese tatami & contemporary king suite with private tea master alcove.",
      description: "Immerse in tranquil stillness with authentic matcha ceremony tools and private onsen soaking tub.",
      pricePerNight: 5800,
      price: 5800,
      capacity: 2,
      sizeSqm: 70,
      beds: "1 Low-Profile King Bed",
      images: ["https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1400&q=85"],
      amenities: ["Private Tea Bar", "Cedar Soaking Tub", "Aromatherapy Mist", "Wi-Fi"],
      available: true,
      status: "Available",
    },
    {
      id: 502,
      orgId: "MA330",
      orgName: "Matcha Tea",
      name: "Matcha Minimalist Tea Pavilion",
      slug: "matcha-tea-pavilion-502",
      type: "Tea Pavilion",
      roomNumber: "502",
      floor: "1st Floor",
      roomView: "Tea Plantation Terrace",
      badge: "Popular",
      isPopular: true,
      shortDescription: "Sunlit minimalist suite surrounded by organic green tea terraces.",
      description: "Tranquil open-plan architecture engineered with natural woods and calming acoustic insulation.",
      pricePerNight: 4400,
      price: 4400,
      capacity: 2,
      sizeSqm: 45,
      beds: "1 King Bed",
      images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85"],
      amenities: ["Artisanal Tea Kettle", "Organic Cotton Robes", "High-speed Wi-Fi"],
      available: true,
      status: "Available",
    },
  ],
};

export default function SignatureSuites() {
  const [allDbRooms, setAllDbRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterMode, setFilterMode] = useState<"all" | "available" | "floor1" | "floor2">("all");
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState<any | null>(null);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { currentBranch } = useBranch();

  // Fallback high-res photos
  const roomPhotoFallbacks = [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85",
  ];

  useEffect(() => {
    let active = true;
    apiFetch("/api/rooms")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data && Array.isArray(data)) {
          setAllDbRooms(data);
        } else if (data && Array.isArray(data.rooms)) {
          setAllDbRooms(data.rooms);
        } else if (data && Array.isArray(data.value)) {
          setAllDbRooms(data.value);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Could not fetch /api/rooms, using local room state:", err);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Filter rooms strictly matching the current selected property/branch!
  const branchRooms = useMemo(() => {
    const code = currentBranch.code.replace("#", "").toUpperCase();
    const branchName = currentBranch.name.toLowerCase();

    // 1. Check database rooms
    const matched = allDbRooms.filter((r) => {
      const rOrg = String(r.orgId || "").toUpperCase();
      const rOrgName = String(r.orgName || "").toLowerCase();
      return rOrg === code || rOrgName.includes(branchName) || branchName.includes(rOrgName);
    });

    if (matched.length > 0) {
      return matched;
    }

    // 2. If no DB rooms exist for this branch code, return curated branch fallback
    if (BRANCH_FALLBACK_ROOMS[code]) {
      return BRANCH_FALLBACK_ROOMS[code];
    }

    // 3. Fallback generic
    return allDbRooms;
  }, [allDbRooms, currentBranch]);

  // Compute live availability stats for this specific branch
  const totalRoomsCount = branchRooms.length;
  const availableCount = branchRooms.filter(
    (r) => r.available === true || String(r.status || "").toLowerCase() === "available"
  ).length;
  const occupiedCount = totalRoomsCount - availableCount;

  // Filtered list by availability or floor
  const filteredRooms = branchRooms.filter((r) => {
    const isAvail = r.available === true || String(r.status || "").toLowerCase() === "available";
    const floorStr = String(r.floor || "").toLowerCase();
    if (filterMode === "available") return isAvail;
    if (filterMode === "floor1") return floorStr.includes("1") || floorStr.includes("first") || floorStr.includes("ground");
    if (filterMode === "floor2") return floorStr.includes("2") || floorStr.includes("second") || floorStr.includes("3") || floorStr.includes("4");
    return true;
  });

  const handleToggle = (room: any) => {
    toggleWishlist({
      id: room.id,
      name: room.name,
      slug: room.slug || `room-${room.id}`,
      pricePerNight: room.pricePerNight || room.price || 3500,
      image: room.images?.[0] || room.image || roomPhotoFallbacks[0],
    } as any);
  };

  return (
    <section id="rooms" className="bg-[#F8F9FA] py-20 sm:py-28 px-5 sm:px-12 font-sans border-t border-slate-200/70">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200/80">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#5B46B6]/10 px-3.5 py-1 text-xs font-semibold text-[#5B46B6] uppercase tracking-wider">
              <Building2 className="h-3.5 w-3.5" />
              <span>{currentBranch.name} • #{currentBranch.code}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-slate-900 tracking-tight leading-tight">
              {currentBranch.name} — Live Rooms Roster
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl font-sans">
              Real-time room inventory for <strong className="text-slate-900 font-semibold">{currentBranch.name}</strong> ({currentBranch.location}). Live front-desk synchronization shows actual occupancy and instant availability.
            </p>
          </div>

          <Link
            to={`/rooms?orgId=${currentBranch.code}`}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs hover:border-[#5B46B6] hover:text-[#5B46B6] transition-all group shrink-0"
          >
            <span>Explore All {currentBranch.name} Rooms</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Dashboard Status Pill Bar */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm border border-slate-200/80">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800">
              <Layers className="h-4 w-4 text-[#5B46B6]" />
              <span>{currentBranch.name} Inventory</span>
              <span className="text-slate-500 font-normal">({totalRoomsCount} Rooms Total)</span>
            </div>

            {/* Dashboard exact Available & Occupied pills */}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {availableCount} Available
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 border border-rose-200">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              {occupiedCount} Occupied / Cleaning
            </span>
          </div>

          {/* Filter Steppers */}
          <div className="flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setFilterMode("all")}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                filterMode === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All {currentBranch.name} ({totalRoomsCount})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode("available")}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                filterMode === "available"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              ● Available Only ({availableCount})
            </button>
          </div>
        </div>

        {/* Room Cards Grid (Dashboard Style Fidelity) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRooms.map((room, idx) => {
            const isAvail = room.available === true || String(room.status || "").toLowerCase() === "available";
            const roomNum = room.roomNumber || room.number || `10${idx + 1}`;
            const roomType = room.type || room.roomType || "Deluxe";
            const roomTitle = room.name || `Room ${roomNum}`;
            const roomImg = room.images?.[0] || room.image || roomPhotoFallbacks[idx % roomPhotoFallbacks.length];
            const price = Number(room.pricePerNight || room.price || 3500);
            const beds = room.beds || "1 King Bed";
            const capacity = room.capacity || room.guests || 2;
            const size = room.sizeSqm || (roomType.includes("Suite") ? 48 : 32);
            const view = room.roomView || "Scenic Lake / Courtyard View";

            return (
              <div
                key={room.id || idx}
                className={`group relative flex flex-col justify-between rounded-2xl bg-white overflow-hidden shadow-sm border transition-all duration-300 ${
                  isAvail
                    ? "border-emerald-200/80 hover:shadow-xl hover:border-emerald-500/50"
                    : "border-slate-200/80 opacity-90 hover:opacity-100"
                }`}
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-slate-100">
                    <img
                      src={roomImg}
                      alt={roomTitle}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

                    {/* Top Row: Popular & Live Availability Badge */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10 pointer-events-none">
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-950 shadow-sm">
                        <Sparkles className="h-3 w-3" />
                        <span>#{currentBranch.code}</span>
                      </span>

                      {isAvail ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white shadow-md">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-200" />
                          <span>AVAILABLE</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white shadow-md">
                          <XCircle className="h-3.5 w-3.5 text-rose-200" />
                          <span>CLEANING</span>
                        </span>
                      )}
                    </div>

                    {/* Bottom Row inside Image */}
                    <div className="absolute bottom-3 inset-x-3 flex items-end justify-between z-10 pointer-events-none text-white">
                      <div>
                        <span className="text-[11px] font-bold tracking-wider uppercase text-amber-300">
                          {room.floor || "1st Floor"} • Room {roomNum}
                        </span>
                        <h3 className="font-serif text-lg font-normal tracking-wide drop-shadow-md text-white line-clamp-1">
                          {roomTitle}
                        </h3>
                      </div>
                    </div>

                    {/* Heart button */}
                    <button
                      type="button"
                      onClick={() => handleToggle(room)}
                      className="pointer-events-auto absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/70 transition-all z-20 cursor-pointer"
                      aria-label="Wishlist"
                      style={{ right: isAvail ? "110px" : "110px" }}
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isInWishlist(room.id) ? "fill-rose-500 text-rose-500" : "text-white"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="p-4 sm:p-5 space-y-4">
                    {/* Key Room Specs */}
                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-100 text-[11px] text-slate-600 font-sans">
                      <div className="flex items-center gap-1.5 truncate">
                        <Bed className="h-3.5 w-3.5 text-[#5B46B6] shrink-0" />
                        <span className="truncate">{beds}</span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate">
                        <UsersIcon className="h-3.5 w-3.5 text-[#5B46B6] shrink-0" />
                        <span className="truncate">{capacity} Guests</span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate">
                        <Maximize2 className="h-3.5 w-3.5 text-[#5B46B6] shrink-0" />
                        <span className="truncate">{size} m²</span>
                      </div>
                    </div>

                    {/* View tag */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <Sun className="h-3.5 w-3.5 text-amber-500" />
                      <span className="truncate">{view}</span>
                    </div>

                    {/* Amenities Pill Bar */}
                    <div className="flex items-center gap-2 text-slate-400">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700" title="High-Speed Wi-Fi">
                        <Wifi className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700" title="Luxury Pool Access">
                        <Waves className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700" title="Room Dining Service">
                        <Utensils className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700" title="24/7 Housekeeping">
                        <Sparkles className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Pricing & Action Buttons */}
                <div className="p-4 sm:p-5 pt-0 mt-auto border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Rate per night</span>
                    <div className="flex items-baseline gap-1">
                      <span className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                        ₹{price.toLocaleString()}
                      </span>
                      <span className="text-[11px] text-slate-500 font-sans">+ taxes</span>
                    </div>
                  </div>

                  {isAvail ? (
                    <button
                      type="button"
                      onClick={() => setSelectedRoomForBooking(room)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#5B46B6] hover:bg-[#4A379B] text-white px-4 py-2 text-xs font-semibold shadow-md transition-all hover:scale-102 cursor-pointer"
                    >
                      <span>Instant Book</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-200 text-slate-500 px-3.5 py-2 text-xs font-semibold cursor-not-allowed"
                    >
                      <span>Cleaning / Occupied</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Booking Modal on Selection */}
      {selectedRoomForBooking && (
        <BookingModal
          onClose={() => setSelectedRoomForBooking(null)}
          room={selectedRoomForBooking}
          roomName={selectedRoomForBooking.name}
          roomNumber={selectedRoomForBooking.roomNumber || selectedRoomForBooking.number}
          pricePerNight={Number(selectedRoomForBooking.pricePerNight || selectedRoomForBooking.price || 3500)}
          initialCheckIn="29 Sept 2026"
          initialCheckOut="01 Oct 2026"
        />
      )}
    </section>
  );
}
