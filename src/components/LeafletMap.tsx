"use client";

import Link from "next/link";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { StatePageData } from "@/data/states";

/**
 * The actual Leaflet map. Loaded only in the browser via next/dynamic
 * (ssr: false) from StateMap — Leaflet touches `window`/`document` at
 * import time, so it must never render on the server.
 */

/** Orange brand pin — a divIcon avoids the broken default Leaflet icon assets. */
const pinIcon = L.divIcon({
  className: "",
  html: '<span style="display:block;width:26px;height:26px;border-radius:9999px;background:#F47B20;border:3px solid #ffffff;box-shadow:0 2px 8px rgba(0,0,0,0.35);"></span>',
  iconSize: [26, 26],
  iconAnchor: [13, 13],
  popupAnchor: [0, -14],
});

export function LeafletMap({ states }: { states: StatePageData[] }) {
  return (
    <MapContainer
      center={[39.5, -98.35]}
      zoom={4}
      scrollWheelZoom
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {states.map((s) => (
        <Marker key={s.slug} position={[s.lat, s.lng]} icon={pinIcon}>
          <Popup>
            <strong>{s.name}</strong>
            <br />
            {s.headline}
            <br />
            <Link href={`/service-areas/${s.slug}`}>
              Roofing in {s.name} →
            </Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
