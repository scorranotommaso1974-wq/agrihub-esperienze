"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import type { ViaDelGusto } from "@/data/vie-del-gusto";
import type { Lang } from "@/context/LanguageContext";

export default function VieMap({
  vie,
  selectedId,
  lang,
  onSelect,
}: {
  vie: ViaDelGusto[];
  selectedId: string | null;
  lang: Lang;
  onSelect: (id: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: [39.982, 18.081],
      zoom: 13,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    // OpenStreetMap + Satellite Esri (nessun watermark CARTO!)
    const osm = L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }
    );

    const satellite = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri",
        maxZoom: 19,
      }
    );

    osm.addTo(map);
    L.control
      .layers(
        {
          Mappa: osm,
          Satellite: satellite,
        },
        undefined,
        { position: "topright" }
      )
      .addTo(map);

    vie.forEach((v) => {
      const isSelected = v.id === selectedId;
      const marker = L.circleMarker([v.lat, v.lng], {
        radius: isSelected ? 12 : 9,
        fillColor: v.colore,
        color: "#ffffff",
        weight: 3,
        fillOpacity: 0.95,
      }).addTo(map);

      const title = lang === "en" ? v.titoloEn : v.titolo;
      const sub = lang === "en" ? v.sottotitoloEn : v.sottotitolo;

      marker.bindTooltip(`${title} · ${v.km}`, {
        direction: "top",
        offset: [0, -10],
      });

      marker.on("click", () => {
        onSelect(v.id);
      });

      marker.bindPopup(
        `<div style="padding:12px 14px;background:#ffffff;color:#1e2b22;">
          <p style="font-size:11px;font-weight:700;color:${v.colore};text-transform:uppercase;margin:0;">${v.km} · ${v.durata}</p>
          <p style="font-size:15px;font-weight:700;margin:3px 0 4px;">${title}</p>
          <p style="font-size:12px;color:#546158;margin:0;">${sub}</p>
        </div>`
      );
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [vie, selectedId, lang, onSelect]);

  return (
    <div
      ref={containerRef}
      aria-label="Mappa interattiva delle 9 Vie del Gusto di Taviano"
      className="h-[360px] w-full rounded-2xl border border-[#e4dccb] sm:h-[440px]"
    />
  );
}
