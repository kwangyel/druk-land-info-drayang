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
    const bounds = polygon.getBounds();

    const fitPlot = () => {
      map.fitBounds(bounds, { padding: [12, 12] });
    };

    fitPlot();

    L.control.zoom({ position: "topright" }).addTo(map);

    const FitPlotControl = L.Control.extend({
      options: { position: "topright" },
      onAdd() {
        const container = L.DomUtil.create("div", "leaflet-bar leaflet-control plot-map-fit-control");
        const button = L.DomUtil.create("button", "plot-map-fit-btn", container);
        button.type = "button";
        button.title = "Fit to plot";
        button.setAttribute("aria-label", "Fit map to plot boundary");
        button.textContent = "⌖";
        L.DomEvent.disableClickPropagation(container);
        L.DomEvent.on(button, "click", (event) => {
          L.DomEvent.preventDefault(event);
          fitPlot();
        });
        return container;
      },
    });
    new FitPlotControl().addTo(map);

    return () => {
      map.remove();
    };
  }, [coordinates]);

  return (
    <div
      className={`plot-map relative z-0 isolate ${className ?? ""}`}
      style={{ transform: tilt ? "perspective(1200px) rotateX(8deg)" : "none" }}
    >
      <div ref={mapRef} className="h-full w-full rounded-xl" />
    </div>
  );
}
