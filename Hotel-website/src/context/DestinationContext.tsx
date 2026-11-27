import React, { createContext, useContext, useState, useEffect } from "react";

export interface Destination {
  id: string;
  name: string;
  location: string;
  country: string;
  heroImage: string;
  tagline: string;
}

export const DESTINATIONS: Destination[] = [
  {
    id: "krabi",
    name: "Krabi Sanctuary, Thailand",
    location: "Phra Nang Peninsula",
    country: "Thailand",
    heroImage: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2560&q=90",
    tagline: "Limestone peaks & crystal emerald lagoon sanctuaries",
  },
  {
    id: "ubud",
    name: "Ubud Jungle Villas, Bali",
    location: "Ayung River Valley",
    country: "Indonesia",
    heroImage: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2560&q=90",
    tagline: "Cascading infinity terraces enveloped by lush tropical canopy",
  },
  {
    id: "udaipur",
    name: "Udaipur Lake Palace, India",
    location: "Lake Pichola",
    country: "India",
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2560&q=90",
    tagline: "Royal marble heritage pavilions floating on serene waters",
  },
  {
    id: "maldives",
    name: "Baa Atoll Overwater, Maldives",
    location: "UNESCO Biosphere Reserve",
    country: "Maldives",
    heroImage: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=2560&q=90",
    tagline: "Private overwater pavilions with seamless ocean horizon views",
  },
];

interface DestinationContextType {
  destination: Destination;
  setDestination: (dest: Destination) => void;
  selectDestinationById: (id: string) => void;
}

const DestinationContext = createContext<DestinationContextType>({
  destination: DESTINATIONS[0],
  setDestination: () => {},
  selectDestinationById: () => {},
});

export function DestinationProvider({ children }: { children: React.ReactNode }) {
  const [destination, setDestination] = useState<Destination>(() => {
    try {
      const saved = localStorage.getItem("luxury_selected_destination");
      if (saved) {
        const found = DESTINATIONS.find((d) => d.id === saved || d.name === saved);
        if (found) return found;
      }
    } catch {}
    return DESTINATIONS[0];
  });

  const selectDestinationById = (id: string) => {
    const found = DESTINATIONS.find((d) => d.id === id || d.name.toLowerCase().includes(id.toLowerCase()));
    if (found) {
      setDestination(found);
      try {
        localStorage.setItem("luxury_selected_destination", found.id);
      } catch {}
      window.dispatchEvent(new CustomEvent("luxury_destination_changed", { detail: found }));
    }
  };

  useEffect(() => {
    const handleCustomChange = (e: any) => {
      if (e.detail && e.detail.id) {
        setDestination(e.detail);
      }
    };
    window.addEventListener("luxury_destination_changed", handleCustomChange);
    return () => window.removeEventListener("luxury_destination_changed", handleCustomChange);
  }, []);

  return (
    <DestinationContext.Provider value={{ destination, setDestination, selectDestinationById }}>
      {children}
    </DestinationContext.Provider>
  );
}

export function useDestination() {
  return useContext(DestinationContext);
}
