"use client";

import dynamic from "next/dynamic";
import type { StatePageData } from "@/data/states";

const LeafletMap = dynamic(
  () => import("./LeafletMap").then((mod) => mod.LeafletMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-mist text-sm font-bold text-slate-500">
        Loading map…
      </div>
    ),
  },
);

/**
 * Client wrapper for the service-area map. Leaflet only renders in the
 * browser (dynamic import with ssr: false), so the /map page itself can
 * stay a server component with real metadata.
 */
export function StateMap({ states }: { states: StatePageData[] }) {
  return <LeafletMap states={states} />;
}
