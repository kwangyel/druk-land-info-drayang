"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import L from "leaflet";
import type { GeoPoint } from "@/types/land";

interface PlotMapProps {
  coordinates: GeoPoint[];
  className?: string;
  tilt?: boolean;
}

export default function PlotMap({ coordinates, className, tilt = false }: PlotMapProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapRef.current || coordinates.length === 0) {
      return;
    }

    const map = L.map(mapRef.current, {
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://mt{s}.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}", {
      subdomains: ["0", "1", "2", "3"],
      attribution: "&copy; Google",
    }).addTo(map);

    const polygon = L.polygon(coordinates, { color: "#22c55e", weight: 3 }).addTo(map);
    map.fitBounds(polygon.getBounds(), { padding: [12, 12] });

    return () => {
      map.remove();
    };
  }, [coordinates]);

  return (
    <div
      className={className}
      style={{ transform: tilt ? "perspective(1200px) rotateX(8deg)" : "none" }}
    >
      <div ref={mapRef} className="h-full w-full rounded-xl" />
    </div>
  );
}
