"use client";

import { useEffect, useRef, useState } from "react";
import { divIcon, latLngBounds, type Marker as LeafletMarker } from "leaflet";
import { CircleMarker, MapContainer, Marker, Popup, TileLayer, ZoomControl, useMap, useMapEvent } from "react-leaflet";
import type { CareArea, CareResult } from "@/lib/careTypes";
import { directions, phoneHref, serviceLabel } from "@/lib/careDirectory";
import { guideMarkerEvents } from "@/components/guide/guideMarkerEvents";
import s from "./Care.module.css";

type Props = { sites: CareResult[]; focus: CareResult | null; area?: CareArea };

function Pin({ places, selected }: { places: CareResult[]; selected: CareResult | null }) {
  const map = useMap();
  const marker = useRef<LeafletMarker>(null);
  const bounds = latLngBounds(places.map(site => site.point!));
  const first = places[0];
  const multiple = places.length > 1;
  const title = multiple ? `Zoom in to ${places.length} locations` : first.name;
  const active = selected?.address === first.address && !multiple;
  useEffect(() => {
    if (active) marker.current?.openPopup();
  }, [active, selected]);

  return (
    <Marker key={title} ref={marker} position={bounds.getCenter()} title={title}
      icon={divIcon({ className: s.marker + " " + (multiple ? s.cluster : first.kind === "urgent" ? s.urgent : ""),
        iconSize: [32, 32], html: multiple ? String(places.length) : first.kind === "hospital" ? "H" : "U" })}
      eventHandlers={guideMarkerEvents(title, multiple ? () => map.fitBounds(bounds, { padding: [44, 44], maxZoom: 16 }) : undefined)}>
      {!multiple && <Popup minWidth={190} maxWidth={250} autoPanPadding={[22, 24]}>
        <div className={s.popup}>
          <small>{serviceLabel[first.kind]}</small>
          <a href={first.url} target="_blank" rel="noreferrer">{first.name} ↗</a>
          <span>{first.address}</span>
          <a href={phoneHref(first)}>{first.phoneLabel} · {first.phone}</a>
          <a href={directions(first)} target="_blank" rel="noreferrer">Directions ↗</a>
        </div>
      </Popup>}
    </Marker>
  );
}

function Pins({ sites, area, focus }: Props) {
  const map = useMap();
  const [zoom, setZoom] = useState(map.getZoom());
  useMapEvent("zoomend", () => setZoom(map.getZoom()));
  useEffect(() => {
    function fit() {
      if (!map.getContainer().clientWidth) return;
      map.invalidateSize({ animate: false });
      if (focus?.point) {
        map.setView(focus.point, 16, { animate: false });
        return;
      }
      map.closePopup();
      const shown = area ? sites.slice(0, 6) : sites;
      const bounds = latLngBounds(shown.map(site => site.point!));
      if (area) bounds.extend(area.centroid);
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15, animate: false });
    }
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map, sites, area, focus]);

  // Group nearby locations on a citywide map. At street level each site has its own pin.
  const groups = new Map<string, CareResult[]>();
  for (const site of sites) {
    const point = map.project(site.point!, zoom);
    const group = zoom >= 16 ? site.address : Math.floor(point.x / 49) + "/" + Math.floor(point.y / 49);
    const entries = groups.get(group) ?? [];
    entries.push(site);
    groups.set(group, entries);
  }
  return <>
    {area && <CircleMarker center={area.centroid} radius={8} pathOptions={{ color: "white", weight: 3, fillColor: "#ab411f", fillOpacity: 1 }}>
      <Popup>{area.name} center</Popup>
    </CircleMarker>}
    {Array.from(groups, ([key, places]) => <Pin key={key} places={places} selected={focus} />)}
  </>;
}

export default function CareMap(props: Props) {
  return (
    <div className={s.map}>
      <MapContainer center={[42.36, -71.08]} zoom={11} maxZoom={18} scrollWheelZoom={false} zoomControl={false}>
        <ZoomControl position="bottomleft" />
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
        <Pins {...props} />
      </MapContainer>
    </div>
  );
}
