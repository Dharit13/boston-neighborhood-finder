"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import type { TieredRecommendation, ScoredNeighborhood } from "@/lib/types";
import {
  MBTA_BRANCHES,
  MBTA_LINE_HEX,
  MBTA_LINE_NAME,
  type MbtaTripPlan,
} from "@/lib/mbtaTransit";

interface Props {
  recommendations: TieredRecommendation[];
  allNeighborhoods: ScoredNeighborhood[];
  selectedId: string | null;
  hoveredId?: string | null;
  onSelect: (id: string) => void;
  activeTripPlan?: MbtaTripPlan | null;
}

export default function NeighborhoodMap({
  recommendations,
  allNeighborhoods,
  selectedId,
  hoveredId,
  onSelect,
  activeTripPlan,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tMapLayerRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const markerLayerRef = useRef<L.LayerGroup | null>(null);
  const [showTMap, setShowTMap] = useState(true);

  const recIndexById = useMemo(() => {
    const map = new Map<string, { rank: number; label: string }>();
    recommendations.forEach((rec, idx) => {
      map.set(rec.neighborhood.neighborhood.id, {
        rank: idx + 1,
        label: rec.label,
      });
    });
    return map;
  }, [recommendations]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [42.356, -71.078],
      zoom: 12,
      scrollWheelZoom: true,
      attributionControl: true,
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · MBTA',
      maxZoom: 18,
    }).addTo(map);

    tMapLayerRef.current = L.layerGroup().addTo(map);
    routeLayerRef.current = L.layerGroup().addTo(map);
    markerLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    // A map first mounted in the collapsed phone view has no dimensions yet.
    const resize = new ResizeObserver(() => {
      if (map.getContainer().clientWidth) map.invalidateSize({ animate: false });
    });
    resize.observe(containerRef.current);

    return () => {
      resize.disconnect();
      map.remove();
      mapRef.current = null;
      tMapLayerRef.current = null;
      routeLayerRef.current = null;
      markerLayerRef.current = null;
    };
  }, []);

  // Draw the route strokes first, then one marker per physical station.
  useEffect(() => {
    const tGroup = tMapLayerRef.current;
    if (!tGroup) return;
    tGroup.clearLayers();
    if (!showTMap) return;

    const stations = new Map<string, typeof MBTA_BRANCHES[number]["stops"][number]>();

    for (const branch of MBTA_BRANCHES) {
      const color = MBTA_LINE_HEX[branch.line];
      const latlngs = branch.stops.map(
        (s) => [s.lat, s.lng] as [number, number]
      );

      L.polyline(latlngs, {
        color: "#FFFFFF",
        weight: 5,
        opacity: 0.9,
        interactive: false,
      }).addTo(tGroup);

      L.polyline(latlngs, {
        color,
        weight: 2.8,
        opacity: 0.78,
        interactive: false,
      }).addTo(tGroup);

      for (const stop of branch.stops) stations.set(stop.id, stop);
    }

    for (const stop of stations.values()) {
      const [first, second] = stop.lines.map(line => MBTA_LINE_HEX[line]);
      const label = stop.lines.map(line => MBTA_LINE_NAME[line]).join(" · ");
      const marker = second
        ? L.marker([stop.lat, stop.lng], {
            title: stop.name + " — " + label,
            icon: L.divIcon({
              className: "",
              iconSize: [14, 14],
              html: `<div style="width:14px;height:14px;border:2px solid white;border-radius:50%;background:linear-gradient(90deg,${first} 50%,${second} 50%);box-shadow:0 0 0 1px #0004"></div>`,
            }),
          })
        : L.circleMarker([stop.lat, stop.lng], {
            radius: 3.2, fillColor: "#FFFFFF", color: first, weight: 1.8, fillOpacity: 1,
          });
      marker.bindTooltip(
        `<div style="font-size:11px;font-weight:700;">(T) ${stop.name}</div><div style="font-size:10px;color:#D1D5DB;">${label}</div>`,
        { direction: "top", className: "clean-map-tooltip" }
      ).addTo(tGroup);
    }
  }, [showTMap]);

  // Active Commute Route (Board -> Transfer -> Exit -> Walk)
  useEffect(() => {
    const rGroup = routeLayerRef.current;
    if (!rGroup) return;
    rGroup.clearLayers();
    if (!activeTripPlan) return;

    for (const leg of activeTripPlan.legs) {
      if (leg.coords.length < 2) continue;
      const hex = MBTA_LINE_HEX[leg.line];
      L.polyline(leg.coords, {
        color: "#FFFFFF",
        weight: 8,
        opacity: 0.95,
      }).addTo(rGroup);
      L.polyline(leg.coords, {
        color: hex,
        weight: 4.5,
        opacity: 1,
      }).addTo(rGroup);
    }

    L.polyline(
      [
        [activeTripPlan.exitStation.lat, activeTripPlan.exitStation.lng],
        [activeTripPlan.destination.lat, activeTripPlan.destination.lng],
      ],
      {
        color: "#1B4965",
        weight: 2.5,
        dashArray: "5, 6",
        opacity: 0.9,
      }
    ).addTo(rGroup);

    for (const tr of activeTripPlan.transfers) {
      const trIcon = L.divIcon({
        className: "",
        iconSize: [140, 26],
        iconAnchor: [70, 30],
        html: `<div style="display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:9999px;background:#1D1F21;color:#FFFFFF;font-size:10px;font-weight:700;border:1.5px solid #FFFFFF;box-shadow:0 3px 10px rgba(29,31,33,0.22);white-space:nowrap;">⇄ Transfer: ${tr.station}</div>`,
      });
      L.marker([tr.lat, tr.lng], { icon: trIcon, keyboard: false, zIndexOffset: 1100 }).addTo(
        rGroup
      );
    }

    const exitHex = MBTA_LINE_HEX[activeTripPlan.exitStation.line];
    const exitIcon = L.divIcon({
      className: "",
      iconSize: [170, 26],
      iconAnchor: [85, -6],
      html: `<div style="display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:9999px;background:${exitHex};color:#FFFFFF;font-size:10px;font-weight:700;border:1.5px solid #FFFFFF;box-shadow:0 3px 10px rgba(29,31,33,0.22);white-space:nowrap;">Exit: ${activeTripPlan.exitStation.name} (~${activeTripPlan.exitStation.walkMinutes}m walk)</div>`,
    });
    L.marker(
      [activeTripPlan.exitStation.lat, activeTripPlan.exitStation.lng],
      { icon: exitIcon, keyboard: false, zIndexOffset: 1150 }
    ).addTo(rGroup);

    const destination = document.createElement("div");
    destination.textContent = "★ " + activeTripPlan.destination.label.slice(0, 22);
    destination.style.cssText = "display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:9999px;background:#1B4965;color:#FFF;font-size:11px;font-weight:700;border:2px solid #FFF;box-shadow:0 4px 12px #1B496559;white-space:nowrap;";
    const destIcon = L.divIcon({
      className: "",
      iconSize: [160, 28],
      iconAnchor: [80, 32],
      html: destination,
    });
    L.marker(
      [activeTripPlan.destination.lat, activeTripPlan.destination.lng],
      { icon: destIcon, keyboard: false, zIndexOffset: 1200 }
    ).addTo(rGroup);
  }, [activeTripPlan]);

  useEffect(() => {
    if (!selectedId || !mapRef.current) return;
    const found = allNeighborhoods.find(
      (n) => n.neighborhood.id === selectedId
    );
    if (found) {
      mapRef.current.panTo(
        [found.neighborhood.centroid.lat, found.neighborhood.centroid.lng],
        { animate: true }
      );
    }
  }, [selectedId, allNeighborhoods]);

  // Airbnb / StreetEasy Capsule Price Markers
  useEffect(() => {
    const group = markerLayerRef.current;
    if (!group) return;
    group.clearLayers();

    const pillIds = new Set(
      allNeighborhoods
        .filter((item) => !item.overBudget)
        .slice(0, 14)
        .map((item) => item.neighborhood.id)
    );
    if (selectedId) pillIds.add(selectedId);
    if (hoveredId) pillIds.add(hoveredId);

    allNeighborhoods.forEach((item) => {
      const n = item.neighborhood;
      const recInfo = recIndexById.get(n.id);
      const isSelected = n.id === selectedId;
      const isHovered = n.id === hoveredId;
      const isActive = isSelected || isHovered;

      let icon: L.DivIcon;

      if (recInfo || pillIds.has(n.id)) {
        const bg = isActive ? "#1B4965" : recInfo ? "#1D1F21" : "#FFFFFF";
        const fg = isActive || recInfo ? "#FFFFFF" : "#1D1F21";
        const border =
          isActive || recInfo ? "1.5px solid #FFFFFF" : "1px solid #D5D7DA";
        const scale = isActive ? "transform:scale(1.08);" : "";
        const rankPrefix = recInfo ? `#${recInfo.rank} · ` : "";

        icon = L.divIcon({
          className: "",
          iconSize: [86, 28],
          iconAnchor: [43, 14],
          html: `<div class="map-price-pill" style="background:${bg};color:${fg};border:${border};${scale}">${rankPrefix}$${item.perPersonRent.toLocaleString()}</div>`,
        });
      } else {
        icon = L.divIcon({
          className: "",
          iconSize: [9, 9],
          iconAnchor: [4.5, 4.5],
          html: `<div style="width:9px;height:9px;border-radius:9999px;background:${
            item.overBudget ? "#9CA3AF" : "#5C6166"
          };border:1.5px solid #FFFFFF;box-shadow:0 1px 4px rgba(29,31,33,0.2);cursor:pointer;"></div>`,
        });
      }

      const marker = L.marker([n.centroid.lat, n.centroid.lng], {
        icon,
        zIndexOffset: isActive
          ? 950
          : recInfo
          ? 600 - recInfo.rank * 20
          : pillIds.has(n.id)
          ? 200
          : 10,
      });

      const badgeText = recInfo
        ? `#${recInfo.rank} ${recInfo.label} · ${Math.round(
            item.matchScore
          )}% match`
        : item.overBudget
        ? "Over target budget"
        : `${Math.round(item.matchScore)}% match`;

      marker.bindTooltip(
        `<div style="line-height:1.35;">
          <div style="font-size:10px;font-weight:700;color:#93C5FD;text-transform:uppercase;letter-spacing:0.04em;">${badgeText}</div>
          <div style="font-weight:700;font-size:13px;color:#FFFFFF;margin-top:1px;">${n.name}</div>
          <div style="font-size:11px;color:#D1D5DB;margin-top:2px;">$${item.perPersonRent.toLocaleString()}/mo · Walk ${
          n.walkScore
        } · Safety ${item.scores.safety}</div>
        </div>`,
        {
          direction: "top",
          offset: [0, -12],
          className: "clean-map-tooltip",
        }
      );

      marker.on("click", () => onSelect(n.id));
      marker.addTo(group);
      marker.getElement()?.setAttribute("aria-label", `Open ${n.name} guide, $${item.perPersonRent.toLocaleString()} per month, ${badgeText}`);
    });
  }, [allNeighborhoods, recIndexById, selectedId, hoveredId, onSelect]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div ref={containerRef} className="w-full h-full z-0" />

      {/* Quiet MBTA Subway Lines Toggle + Legend + Direct MBTA.com Link */}
      <div className="absolute top-3 left-14 right-3 z-[400] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
          <button
            type="button"
            aria-pressed={showTMap}
            onClick={() => setShowTMap((v) => !v)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-medium shadow-xs border transition-all flex items-center gap-1.5 ${
              showTMap
                ? "bg-[#111111] text-white border-[#111111]"
                : "bg-white/95 text-[#111111] border-[#E5E5E5]"
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white text-[#111111] text-[9px] font-bold flex items-center justify-center">
              T
            </span>
            MBTA Lines {showTMap ? "On" : "Off"}
          </button>

          {showTMap && (
            <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm shadow-xs border border-[#E5E5E5] text-[10px] font-medium text-[#111111]">
              {(["red", "orange", "green", "blue", "silver"] as const).map(line => (
                <span key={line} className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: MBTA_LINE_HEX[line] }} />
                  {MBTA_LINE_NAME[line].replace(" Line", "")}
                </span>
              ))}
            </div>
          )}
        </div>

        <a
          href="https://www.mbta.com/trip-planner"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto px-3 py-1.5 rounded-full bg-white/95 hover:bg-white backdrop-blur-sm shadow-xs border border-[#E5E5E5] hover:border-[#111111] text-[11px] font-medium text-[#111111] transition-colors"
        >
          MBTA Trip Planner ↗
        </a>
      </div>
    </div>
  );
}
