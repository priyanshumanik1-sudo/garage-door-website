import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import type { DoorStyle, GalleryFilter } from "@/data/site";

interface GalleryState {
  filter: GalleryFilter;
  setFilter: (filter: GalleryFilter) => void;
  selected: DoorStyle | null;
  setSelected: (door: DoorStyle | null) => void;
}

const GalleryContext = createContext<GalleryState | null>(null);

export function GalleryProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [selected, setSelected] = useState<DoorStyle | null>(null);
  const value = useMemo(() => ({ filter, setFilter, selected, setSelected }), [filter, selected]);
  return <GalleryContext.Provider value={value}>{children}</GalleryContext.Provider>;
}

export function useGallery() {
  const value = useContext(GalleryContext);
  if (!value) throw new Error("useGallery must be used inside GalleryProvider");
  return value;
}
