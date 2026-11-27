import { useEffect, useMemo, useRef, useState } from "react";
import {
  FiSearch,
  FiX,
  FiSliders,
  FiChevronDown,
  FiGrid,
  FiList,
  FiMapPin,
  FiGlobe,
  FiUsers,
  FiMinus,
  FiPlus,
  FiCalendar,
  FiRotateCcw,
} from "react-icons/fi";
import RoomRow from "./RoomRow";
import RoomCard from "./RoomCard";
import RoomQuickViewModal from "./RoomQuickViewModal";
import AirbnbFiltersModal from "./AirbnbFiltersModal";
import { apiFetch } from "../../lib/api";
import { useBranch } from "../../context/BranchContext";

const CATEGORIES = [
  {
    id: "ALL",
    label: "All Rooms",
    image: "/images/rooms/room-1.avif",
  },
  {
    id: "Deluxe",
    label: "Deluxe",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Super Deluxe",
    label: "Super Deluxe",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Suite",
    label: "Executive Suite",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Presidential Suite",
    label: "Presidential Suite",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Standard",
    label: "Standard",
    image: "/images/rooms/room-3.avif",
  },
];

const SORTS = [
  { value: "newest", label: "Recommended" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

const ALL_PROPERTIES_OPTION = { orgId: "", name: "All Branches", code: "ALL" };

const DEFAULT_BRANCHES = [
  { orgId: "", name: "All Branches", code: "ALL" },
  { orgId: "AS435", name: "Ashirwad Luxury Resort", code: "AS435", location: "Udaipur, Rajasthan" },
  { orgId: "JP01", name: "Jaipur Palace Heritage", code: "JP01", location: "Jaipur, Rajasthan" },
  { orgId: "AJ01", name: "Ajmer Oasis Retreat", code: "AJ01", location: "Ajmer, Rajasthan" },
  { orgId: "CH560", name: "Cheery Boutique", code: "CH560", location: "Goa Beachside" },
  { orgId: "MA330", name: "Matcha Valley Zen", code: "MA330", location: "Munnar, Kerala" },
];

const DEFAULT_BROWSER_ROOMS = [
  {
    id: 101,
    name: "Lakeside Luxury Suite",
    slug: "lakeside-suite",
    type: "Suite",
    roomNumber: "101",
    floor: "3rd Floor",
    roomView: "Panoramic Lake View",
    orgId: "AS435",
    orgName: "Ashirwad Luxury Resort",
    pricePerNight: 3890,
    price: 3890,
    capacity: 2,
    rating: 4.9,
    reviewsCount: 18,
    isPopular: true,
    available: true,
    status: "Available",
    beds: "1 Super King Bed",
    sizeSqm: 52,
    images: [
      "/images/rooms/room-2.avif",
      "/images/rooms/room-1.avif",
      "/images/rooms/room-3.avif",
      "/images/rooms/room-4.avif",
    ],
    amenities: ["Free Wi-Fi", "Lakeview Balcony", "Jacuzzi", "Smart TV", "Breakfast Included", "Air Conditioning"],
    description: "Panoramic lake views with a private balcony, king bed, and marble Jacuzzi bathroom.",
  },
  {
    id: 102,
    name: "Garden Deluxe Room",
    slug: "garden-room",
    type: "Deluxe",
    roomNumber: "102",
    floor: "Ground Floor",
    roomView: "Botanical Garden View",
    orgId: "AS435",
    orgName: "Ashirwad Luxury Resort",
    pricePerNight: 2490,
    price: 2490,
    capacity: 2,
    rating: 4.8,
    reviewsCount: 14,
    isPopular: true,
    available: true,
    status: "Available",
    beds: "1 King Bed",
    sizeSqm: 38,
    images: [
      "/images/rooms/room-3.avif",
      "/images/rooms/room-4.avif",
      "/images/rooms/room-1.avif",
    ],
    amenities: ["Free Wi-Fi", "Garden Terrace", "Rain Shower", "Smart TV", "Breakfast Included", "Air Conditioning"],
    description: "Peaceful ground-floor retreat with lush garden terrace access and plush king bedding.",
  },
  {
    id: 103,
    name: "Panorama Executive Suite",
    slug: "panorama-suite",
    type: "Suite",
    roomNumber: "103",
    floor: "5th Floor",
    roomView: "360° Mountain Skyline View",
    orgId: "JP01",
    orgName: "Jaipur Palace Heritage",
    pricePerNight: 4590,
    price: 4590,
    capacity: 3,
    rating: 5.0,
    reviewsCount: 24,
    isPopular: true,
    available: true,
    status: "Available",
    beds: "1 King Bed + Sofa Bed",
    sizeSqm: 65,
    images: [
      "/images/rooms/room-4.avif",
      "/images/rooms/room-5.avif",
      "/images/rooms/room-6.avif",
    ],
    amenities: ["Free Wi-Fi", "Mountain View", "Living Lounge", "Executive Workstation", "Jacuzzi", "Breakfast Included"],
    description: "Corner suite offering 270-degree mountain vistas, separate lounge, and premium amenities.",
  },
  {
    id: 104,
    name: "Royal Presidential Villa",
    slug: "royal-presidential-villa",
    type: "Presidential Suite",
    roomNumber: "301",
    floor: "Top Floor",
    roomView: "Private Valley View",
    orgId: "AS435",
    orgName: "Ashirwad Luxury Resort",
    pricePerNight: 7500,
    price: 7500,
    capacity: 4,
    rating: 4.95,
    reviewsCount: 31,
    isPopular: true,
    available: true,
    status: "Available",
    beds: "2 Royal King Beds",
    sizeSqm: 85,
    images: [
      "/images/rooms/5.webp",
      "/images/rooms/room-2.avif",
      "/images/rooms/room-1.avif",
    ],
    amenities: ["Private Pool", "Butler Service", "Free Wi-Fi", "Jacuzzi", "Balcony", "Breakfast Included"],
    description: "Ultimate luxury residence with private infinity pool, dedicated butler, and sweeping panoramas.",
  },
  {
    id: 105,
    name: "Super Deluxe Ocean View",
    slug: "super-deluxe-ocean-view",
    type: "Super Deluxe",
    roomNumber: "205",
    floor: "2nd Floor",
    roomView: "Ocean Horizon View",
    orgId: "CH560",
    orgName: "Cheery Boutique",
    pricePerNight: 3400,
    price: 3400,
    capacity: 2,
    rating: 4.85,
    reviewsCount: 19,
    isPopular: false,
    available: true,
    status: "Available",
    beds: "1 King Bed",
    sizeSqm: 42,
    images: [
      "/images/rooms/room-5.avif",
      "/images/rooms/room-3.avif",
      "/images/rooms/room-2.avif",
    ],
    amenities: ["Free Wi-Fi", "Ocean Balcony", "Air Conditioning", "Coffee Maker", "Breakfast Included"],
    description: "Bright seaside room with private ocean-facing terrace and luxury soaking bath.",
  },
  {
    id: 106,
    name: "Standard Cozy City Retreat",
    slug: "standard-cozy-city-retreat",
    type: "Standard",
    roomNumber: "105",
    floor: "1st Floor",
    roomView: "Courtyard View",
    orgId: "AJ01",
    orgName: "Ajmer Oasis Retreat",
    pricePerNight: 1990,
    price: 1990,
    capacity: 2,
    rating: 4.65,
    reviewsCount: 16,
    isPopular: false,
    available: true,
    status: "Available",
    beds: "1 Queen Bed",
    sizeSqm: 28,
    images: [
      "/images/rooms/room-1.avif",
      "/images/rooms/room-3.avif",
    ],
    amenities: ["Free Wi-Fi", "Air Conditioning", "HD TV", "Daily Housekeeping", "Private Bath"],
    description: "Smart and comfortable standard room equipped with all essentials for business or quick trips.",
  },
  {
    id: 107,
    name: "Matcha Zen Garden Villa",
    slug: "matcha-zen-garden-villa",
    type: "Suite",
    roomNumber: "501",
    floor: "Ground Floor",
    roomView: "Tea Plantation View",
    orgId: "MA330",
    orgName: "Matcha Valley Zen",
    pricePerNight: 5100,
    price: 5100,
    capacity: 3,
    rating: 4.9,
    reviewsCount: 22,
    isPopular: true,
    available: true,
    status: "Available",
    beds: "1 King Bed + Tatami Daybed",
    sizeSqm: 68,
    images: [
      "/images/rooms/room-6.avif",
      "/images/rooms/room-4.avif",
      "/images/rooms/room-2.avif",
    ],
    amenities: ["Tea Ceremony Pavilion", "Private Zen Courtyard", "Free Wi-Fi", "Soaking Onsen Tub", "Breakfast Included"],
    description: "Serene wellness villa with aromatic cedar woodwork, private open-air bath, and tea ceremony setup.",
  },
  {
    id: 108,
    name: "Heritage Royal Deluxe",
    slug: "heritage-royal-deluxe",
    type: "Deluxe",
    roomNumber: "208",
    floor: "2nd Floor",
    roomView: "Heritage Palace Courtyard",
    orgId: "JP01",
    orgName: "Jaipur Palace Heritage",
    pricePerNight: 2950,
    price: 2950,
    capacity: 2,
    rating: 4.78,
    reviewsCount: 15,
    isPopular: false,
    available: true,
    status: "Available",
    beds: "1 Four-Poster King Bed",
    sizeSqm: 36,
    images: [
      "/images/rooms/room-2.avif",
      "/images/rooms/room-5.avif",
    ],
    amenities: ["Free Wi-Fi", "Handcrafted Decor", "Air Conditioning", "Rain Shower", "Breakfast Included"],
    description: "Traditional Rajasthani artistry blended with modern luxury, overlooking marble arches.",
  },
];

function getLocalOrFallbackRooms(params: {
  selectedOrg?: string;
  searchQuery?: string;
  selectedCategory?: string;
  types?: Set<string>;
  amenities?: Set<string>;
  totalGuests?: number;
  minPrice?: string;
  maxPrice?: string;
  showAvailableOnly?: boolean;
  sort?: string;
}) {
  let sourceRooms: any[] = [];
  try {
    const raw = localStorage.getItem("hotel_rooms_data") || localStorage.getItem("hotel_rooms");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        sourceRooms = parsed.map((r: any, idx: number) => ({
          ...r,
          id: r.id || idx + 1,
          slug: r.slug || `room-${r.number || r.roomNumber || r.id || idx + 1}`,
          name: r.name || r.title || `Room ${r.number || r.roomNumber || idx + 1}`,
          pricePerNight: Number(r.pricePerNight || r.price || 2500),
          price: Number(r.pricePerNight || r.price || 2500),
          capacity: Number(r.capacity || r.guests || 2),
          rating: Number(r.rating || 4.8),
          reviewsCount: Number(r.reviewsCount || 10 + (idx % 15)),
          available: r.status ? r.status.toLowerCase() === "available" : r.available !== false,
          images: Array.isArray(r.images) && r.images.length > 0 ? r.images : r.image ? [r.image] : [`/images/rooms/room-${(idx % 6) + 1}.avif`],
          amenities: Array.isArray(r.amenities) ? r.amenities : ["Free Wi-Fi", "Air Conditioning", "Smart TV"],
        }));
      }
    }
  } catch (e) {
    // ignore
  }

  if (!sourceRooms.length) {
    sourceRooms = [...DEFAULT_BROWSER_ROOMS];
  }

  // Filter by branch/orgId
  if (params.selectedOrg && params.selectedOrg !== "ALL") {
    const targetOrg = params.selectedOrg.toUpperCase();
    const matched = sourceRooms.filter((r) => {
      const rOrg = String(r.orgId || r.org_id || "").toUpperCase();
      return rOrg === targetOrg || !rOrg;
    });
    if (matched.length > 0) {
      sourceRooms = matched;
    }
  }

  // Filter by category
  if (params.selectedCategory && params.selectedCategory !== "ALL") {
    sourceRooms = sourceRooms.filter((r) =>
      String(r.type || "").toLowerCase().includes(params.selectedCategory!.toLowerCase())
    );
  }

  // Filter by types set
  if (params.types && params.types.size > 0) {
    sourceRooms = sourceRooms.filter((r) => params.types!.has(r.type));
  }

  // Filter by search query
  if (params.searchQuery && params.searchQuery.trim()) {
    const q = params.searchQuery.toLowerCase().trim();
    sourceRooms = sourceRooms.filter(
      (r) =>
        r.name?.toLowerCase().includes(q) ||
        r.type?.toLowerCase().includes(q) ||
        r.description?.toLowerCase().includes(q) ||
        r.roomView?.toLowerCase().includes(q) ||
        String(r.roomNumber || "").includes(q)
    );
  }

  // Filter by guests
  if (params.totalGuests && params.totalGuests > 1) {
    sourceRooms = sourceRooms.filter((r) => (r.capacity || 2) >= params.totalGuests!);
  }

  // Filter by price
  if (params.minPrice) {
    const min = Number(params.minPrice);
    if (!isNaN(min)) sourceRooms = sourceRooms.filter((r) => r.pricePerNight >= min);
  }
  if (params.maxPrice) {
    const max = Number(params.maxPrice);
    if (!isNaN(max)) sourceRooms = sourceRooms.filter((r) => r.pricePerNight <= max);
  }

  // Filter by availability
  if (params.showAvailableOnly) {
    sourceRooms = sourceRooms.filter((r) => r.available);
  }

  // Sort
  if (params.sort === "price_asc") {
    sourceRooms.sort((a, b) => a.pricePerNight - b.pricePerNight);
  } else if (params.sort === "price_desc") {
    sourceRooms.sort((a, b) => b.pricePerNight - a.pricePerNight);
  } else if (params.sort === "rating") {
    sourceRooms.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else {
    sourceRooms.sort((a, b) => (b.available ? 1 : 0) - (a.available ? 1 : 0));
  }

  return sourceRooms;
}

export default function RoomsBrowser() {
  const { currentBranch } = useBranch();
  const [selectedOrg, setSelectedOrg] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("orgId") || params.get("org") || currentBranch.code || "";
  });

  useEffect(() => {
    if (currentBranch && currentBranch.code) {
      setSelectedOrg(currentBranch.code);
    }
  }, [currentBranch]);
  const [orgList, setOrgList] = useState<any[]>([ALL_PROPERTIES_OPTION]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  // Filter States
  const [types, setTypes] = useState(new Set<string>());
  const [amenities, setAmenities] = useState(new Set<string>());
  const [adults, setAdults] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Dates state
  const todayStr = new Date().toISOString().split("T")[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const [checkInDate, setCheckInDate] = useState(todayStr);
  const [checkOutDate, setCheckOutDate] = useState(tomorrowStr);

  // Popover States for Search Capsule
  const [activeCapsuleTab, setActiveCapsuleTab] = useState<string | null>(null);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const capsuleRef = useRef<HTMLDivElement>(null);

  // Rooms Data
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quickViewRoom, setQuickViewRoom] = useState<any | null>(null);

  // Total guests
  const totalGuests = adults + childrenCount;

  // Load organizations
  useEffect(() => {
    let active = true;
    apiFetch("/api/organizations")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (active && d && Array.isArray(d.organizations) && d.organizations.length > 0) {
          const apiOrgs = d.organizations
            .filter((o: any) => !o.status || o.status === "Active")
            .map((o: any) => ({
              orgId: o.orgId || o.org_id,
              name: o.name,
              code: o.orgId || o.org_id,
              logoUrl: o.logoUrl || o.logo_url || "",
              location: o.location || o.place || "",
            }));

          const map = new Map();
          [ALL_PROPERTIES_OPTION, ...apiOrgs].forEach((o) => {
            if (o && o.orgId !== undefined && !map.has(o.orgId)) {
              map.set(o.orgId, o);
            }
          });
          setOrgList(Array.from(map.values()));
        } else if (active) {
          setOrgList(DEFAULT_BRANCHES);
        }
      })
      .catch(() => {
        if (active) setOrgList(DEFAULT_BRANCHES);
      });
    return () => {
      active = false;
    };
  }, []);

  // Close capsule popover on outside click
  useEffect(() => {
    if (!activeCapsuleTab) return;
    function onClick(e: MouseEvent) {
      if (capsuleRef.current && capsuleRef.current.contains(e.target as Node)) {
        return;
      }
      setActiveCapsuleTab(null);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [activeCapsuleTab]);

  // Query String Calculation
  const queryString = useMemo(() => {
    const p = new URLSearchParams();
    if (selectedOrg) p.set("orgId", selectedOrg);
    if (searchQuery) p.set("search", searchQuery);
    if (selectedCategory && selectedCategory !== "ALL") p.set("type", selectedCategory);
    else if (types.size) p.set("type", [...types].join(","));
    if (amenities.size) p.set("amenities", [...amenities].join(","));
    if (totalGuests > 1) p.set("guests", String(totalGuests));
    if (minPrice) p.set("minPrice", minPrice);
    if (maxPrice) p.set("maxPrice", maxPrice);
    if (sort !== "newest") p.set("sort", sort);

    if (!window.location.hash) {
      const newUrl = window.location.pathname + (p.toString() ? "?" + p.toString() : "");
      window.history.replaceState({}, "", newUrl);
    }

    return p.toString();
  }, [selectedOrg, searchQuery, selectedCategory, types, amenities, totalGuests, minPrice, maxPrice, sort]);

  // Fetch Rooms
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const t = setTimeout(() => {
      apiFetch(`/api/rooms?${queryString}`)
        .then((r) => (r.ok ? r.json() : Promise.reject(r)))
        .then((d) => {
          if (!active) return;
          const roomsArr = Array.isArray(d) ? d : d && Array.isArray(d.rooms) ? d.rooms : null;
          if (roomsArr && roomsArr.length > 0) {
            let mapped = roomsArr.map((r: any) => ({
              ...r,
              available: r.status ? r.status.toLowerCase() === "available" : !r.booking,
            }));

            if (showAvailableOnly) {
              mapped = mapped.filter((r: any) => r.available);
            }

            if (sort === "price_asc") {
              mapped.sort(
                (a: any, b: any) =>
                  Number(a.pricePerNight || a.price || 0) -
                  Number(b.pricePerNight || b.price || 0)
              );
            } else if (sort === "price_desc") {
              mapped.sort(
                (a: any, b: any) =>
                  Number(b.pricePerNight || b.price || 0) -
                  Number(a.pricePerNight || a.price || 0)
              );
            } else if (sort === "rating") {
              mapped.sort(
                (a: any, b: any) => Number(b.rating || 0) - Number(a.rating || 0)
              );
            } else {
              mapped.sort(
                (a: any, b: any) => (b.available ? 1 : 0) - (a.available ? 1 : 0)
              );
            }

            setRooms(mapped);
          } else {
            const fallback = getLocalOrFallbackRooms({
              selectedOrg,
              searchQuery,
              selectedCategory,
              types,
              amenities,
              totalGuests,
              minPrice,
              maxPrice,
              showAvailableOnly,
              sort,
            });
            setRooms(fallback);
          }
          setError(null);
        })
        .catch(() => {
          if (!active) return;
          const fallback = getLocalOrFallbackRooms({
            selectedOrg,
            searchQuery,
            selectedCategory,
            types,
            amenities,
            totalGuests,
            minPrice,
            maxPrice,
            showAvailableOnly,
            sort,
          });
          setRooms(fallback);
          setError(null);
        })
        .finally(() => active && setLoading(false));
    }, 250);

    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [queryString, showAvailableOnly, sort]);

  const activeOrgObj = useMemo(() => {
    return orgList.find((o) => o.orgId === selectedOrg) || ALL_PROPERTIES_OPTION;
  }, [orgList, selectedOrg]);

  const filterCount =
    (selectedOrg ? 1 : 0) +
    (searchQuery ? 1 : 0) +
    types.size +
    amenities.size +
    (totalGuests > 1 ? 1 : 0) +
    (minPrice ? 1 : 0) +
    (maxPrice ? 1 : 0) +
    (showAvailableOnly ? 1 : 0);

  function resetAll() {
    setSelectedOrg("");
    setSearchQuery("");
    setSelectedCategory("ALL");
    setShowAvailableOnly(false);
    setTypes(new Set());
    setAmenities(new Set());
    setAdults(1);
    setChildrenCount(0);
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setError(null);
  }

  return (
    <div className="font-sans space-y-7">
      {/* 1. AIRBNB STICKY / FLOATING SEARCH CAPSULE */}
      <div className="flex justify-center w-full">
        <div
          ref={capsuleRef}
          className="relative flex flex-col md:flex-row items-center w-full max-w-4xl rounded-3xl md:rounded-full bg-white border border-slate-200/90 shadow-[0_8px_28px_rgba(0,0,0,0.08)] transition-all hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)] p-2 md:p-1.5"
        >
          {/* Section A: Destination / Branch */}
          <div className="relative w-full md:w-5/12">
            <button
              type="button"
              onClick={() =>
                setActiveCapsuleTab(activeCapsuleTab === "branch" ? null : "branch")
              }
              className={`w-full text-left px-5 py-2.5 rounded-full transition-colors cursor-pointer ${
                activeCapsuleTab === "branch"
                  ? "bg-slate-100 shadow-xs"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="text-[11px] font-bold text-slate-900 tracking-wide">
                Where
              </div>
              <div className="text-xs font-medium text-slate-500 truncate">
                {selectedOrg ? activeOrgObj.name : "Search all branches"}
              </div>
            </button>

            {/* Branch Dropdown */}
            {activeCapsuleTab === "branch" && (
              <div className="absolute left-0 top-full mt-3 w-full sm:w-80 rounded-3xl bg-white p-3 shadow-2xl border border-slate-100 z-50 animate-fade-in">
                <div className="text-xs font-bold text-slate-400 px-3 py-1.5 uppercase">
                  Select Hotel Branch
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOrg("");
                    setActiveCapsuleTab(null);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-left text-xs font-bold transition-colors ${
                    !selectedOrg
                      ? "bg-slate-900 text-white"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <FiGlobe className="h-4 w-4" />
                    <span>All Hotel Branches</span>
                  </div>
                </button>

                <div className="my-1.5 h-px bg-slate-100" />

                {orgList
                  .filter((o) => o.orgId)
                  .map((org) => {
                    const isSelected = selectedOrg === org.orgId;
                    return (
                      <button
                        key={org.orgId}
                        type="button"
                        onClick={() => {
                          setSelectedOrg(org.orgId);
                          setActiveCapsuleTab(null);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-2xl text-left text-xs font-semibold transition-colors ${
                          isSelected
                            ? "bg-slate-900 text-white font-bold"
                            : "text-slate-800 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <FiMapPin className="h-4 w-4 shrink-0 text-slate-400" />
                          <span className="truncate">{org.name}</span>
                        </div>
                      </button>
                    );
                  })}
              </div>
            )}
          </div>

          <div className="hidden md:block h-8 w-px bg-slate-200" />

          {/* Section B: Dates (Check in / Check out) */}
          <div className="relative w-full md:w-4/12">
            <button
              type="button"
              onClick={() =>
                setActiveCapsuleTab(activeCapsuleTab === "dates" ? null : "dates")
              }
              className={`w-full text-left px-5 py-2.5 rounded-full transition-colors cursor-pointer ${
                activeCapsuleTab === "dates"
                  ? "bg-slate-100 shadow-xs"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="text-[11px] font-bold text-slate-900 tracking-wide">
                Stay dates
              </div>
              <div className="text-xs font-medium text-slate-500 truncate">
                {checkInDate ? `${checkInDate} to ${checkOutDate}` : "Add dates"}
              </div>
            </button>

            {/* Dates Popover */}
            {activeCapsuleTab === "dates" && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-80 rounded-3xl bg-white p-5 shadow-2xl border border-slate-100 z-50 animate-fade-in">
                <div className="text-xs font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <FiCalendar className="h-4 w-4 text-slate-500" /> Choose Stay Dates
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full text-xs font-semibold rounded-xl border border-slate-200 p-2.5 outline-none focus:border-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full text-xs font-semibold rounded-xl border border-slate-200 p-2.5 outline-none focus:border-slate-900"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCapsuleTab(null)}
                  className="mt-4 w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-black transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </div>

          <div className="hidden md:block h-8 w-px bg-slate-200" />

          {/* Section C: Who / Guests & Search Button */}
          <div className="relative w-full md:w-5/12 flex items-center justify-between pl-3 pr-2 py-1">
            <button
              type="button"
              onClick={() =>
                setActiveCapsuleTab(activeCapsuleTab === "guests" ? null : "guests")
              }
              className={`flex-1 text-left px-3 py-2 rounded-full transition-colors cursor-pointer ${
                activeCapsuleTab === "guests"
                  ? "bg-slate-100 shadow-xs"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="text-[11px] font-bold text-slate-900 tracking-wide">
                Who
              </div>
              <div className="text-xs font-medium text-slate-500 truncate">
                {totalGuests > 1 ? `${totalGuests} guests` : "1 guest"}
              </div>
            </button>

            {/* Guests Popover */}
            {activeCapsuleTab === "guests" && (
              <div className="absolute right-0 top-full mt-3 w-80 rounded-3xl bg-white p-5 shadow-2xl border border-slate-100 z-50 animate-fade-in">
                <div className="space-y-4">
                  {/* Adults */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-900">Adults</div>
                      <div className="text-[11px] text-slate-400">Ages 13 or above</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.max(1, a - 1))}
                        disabled={adults <= 1}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 disabled:opacity-30 hover:border-slate-800"
                      >
                        <FiMinus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults((a) => a + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:border-slate-800"
                      >
                        <FiPlus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <div>
                      <div className="text-xs font-bold text-slate-900">Children</div>
                      <div className="text-[11px] text-slate-400">Ages 2–12</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setChildrenCount((c) => Math.max(0, c - 1))}
                        disabled={childrenCount <= 0}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 disabled:opacity-30 hover:border-slate-800"
                      >
                        <FiMinus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold">
                        {childrenCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setChildrenCount((c) => c + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:border-slate-800"
                      >
                        <FiPlus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCapsuleTab(null)}
                  className="mt-5 w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-black transition-colors"
                >
                  Done
                </button>
              </div>
            )}

            {/* Circular Search Icon Button */}
            <button
              type="button"
              onClick={() => setActiveCapsuleTab(null)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-500 hover:bg-rose-600 text-white shadow-md active:scale-95 transition-all ml-2"
              title="Search"
            >
              <FiSearch className="h-4 w-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. AIRBNB HORIZONTAL CATEGORIES BAR & FILTERS BUTTON */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 pb-3">
        {/* Horizontal Category Icons List with Luxury Image Avatars */}
        <div className="flex items-center gap-4 sm:gap-7 overflow-x-auto scrollbar-none py-1">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`group flex flex-col items-center gap-2 shrink-0 pb-2 cursor-pointer transition-all border-b-2 ${
                  isSelected
                    ? "border-slate-900 font-bold"
                    : "border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300 font-medium"
                }`}
              >
                <div
                  className={`relative h-11 w-11 sm:h-12 sm:w-12 rounded-2xl overflow-hidden transition-all duration-300 ${
                    isSelected
                      ? "ring-2 ring-slate-900 ring-offset-2 scale-105 shadow-md"
                      : "ring-1 ring-slate-200 opacity-80 group-hover:opacity-100 group-hover:scale-105 group-hover:ring-slate-400 shadow-2xs"
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div
                    className={`absolute inset-0 bg-black/10 transition-opacity ${
                      isSelected ? "opacity-0" : "group-hover:opacity-0"
                    }`}
                  />
                </div>
                <span
                  className={`text-[11px] sm:text-xs tracking-tight whitespace-nowrap transition-colors ${
                    isSelected ? "text-slate-900 font-extrabold" : "text-slate-600 font-semibold"
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filters Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsFilterModalOpen(true)}
            className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-slate-800 transition-colors shadow-2xs cursor-pointer"
          >
            <FiSliders className="h-3.5 w-3.5" />
            <span>Filters</span>
            {filterCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white text-[11px] font-extrabold">
                {filterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 3. SUB-HEADER: Result Count, Sort, and Grid/List Mode */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 font-medium">
        <div>
          {loading ? (
            <span>Searching rooms…</span>
          ) : (
            <span className="font-semibold text-slate-800">
              Showing {rooms.length} {rooms.length === 1 ? "room" : "rooms"}
              {selectedOrg && ` in ${activeOrgObj.name}`}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Reset Filters shortcut if applied */}
          {filterCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <FiRotateCcw className="h-3 w-3" /> Clear filters
            </button>
          )}

          {/* Sort Selector */}
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-7 py-1.5 text-xs font-semibold text-slate-700 outline-none hover:border-slate-400 cursor-pointer"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <FiChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 h-3.5 w-3.5 pointer-events-none" />
          </div>

          {/* Grid / List Switcher */}
          <div className="flex items-center rounded-xl border border-slate-200 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === "grid"
                  ? "bg-slate-900 text-white"
                  : "text-slate-400 hover:text-slate-900"
              }`}
            >
              <FiGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === "list"
                  ? "bg-slate-900 text-white"
                  : "text-slate-400 hover:text-slate-900"
              }`}
            >
              <FiList className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. ROOMS CARD GRID */}
      {error ? (
        <div className="rounded-3xl bg-red-50 p-8 text-center text-red-600 border border-red-200">
          <p className="font-bold">{error}</p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-3 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white"
          >
            Reset
          </button>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse flex flex-col space-y-3">
              <div className="aspect-[20/19] rounded-3xl bg-slate-200" />
              <div className="h-4 w-2/3 bg-slate-200 rounded" />
              <div className="h-3 w-1/2 bg-slate-200 rounded" />
              <div className="h-4 w-1/3 bg-slate-200 rounded" />
            </div>
          ))}
        </div>
      ) : rooms.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 p-16 text-center">
          <h3 className="text-lg font-bold text-slate-900">No rooms found</h3>
          <p className="mt-1 text-xs text-slate-500 max-w-sm">
            Try adjusting your search criteria, clearing filters, or exploring all hotel branches.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-4 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-black transition-colors"
          >
            Clear all filters
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onQuickView={(r) => setQuickViewRoom(r)}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-6 max-w-5xl mx-auto">
          {rooms.map((room, i) => (
            <RoomRow
              key={room.id}
              room={room}
              reverse={i % 2 === 1}
              index={i}
              onQuickView={(r) => setQuickViewRoom(r)}
            />
          ))}
        </div>
      )}

      {/* 5. AIRBNB FILTERS MODAL */}
      <AirbnbFiltersModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        types={types}
        setTypes={setTypes}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        amenities={amenities}
        setAmenities={setAmenities}
        showAvailableOnly={showAvailableOnly}
        setShowAvailableOnly={setShowAvailableOnly}
        onReset={resetAll}
        totalRoomsCount={rooms.length}
      />

      {/* 6. QUICK VIEW MODAL */}
      {quickViewRoom && (
        <RoomQuickViewModal
          room={quickViewRoom}
          onClose={() => setQuickViewRoom(null)}
        />
      )}
    </div>
  );
}
