"use client";

import { useEffect, useState } from "react";
import { divIcon, latLngBounds, type Map as LeafletMap } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvent } from "react-leaflet";
import { directions, type Location } from "@/lib/education";
import { guideMarkerEvents } from "@/components/guide/guideMarkerEvents";
import styles from "./Education.module.css";

function bounds(places: Location[]) {
  return latLngBounds(places.map(place => [place.lat, place.lng]));
}

// Group nearby markers in projected pixels, so zooming separates campuses.
// Co-located schools keep a single popup with links to every state profile.
function groupNearby(map: LeafletMap, zoom: number, locations: Location[]) {
  const cells = new Map<string, Location[]>();
  for (const location of locations) {
    const { x, y } = map.project([location.lat, location.lng], zoom);
    const key = `${Math.floor(x / 44)}-${Math.floor(y / 44)}`;
    const group = cells.get(key);
    if (group) group.push(location);
    else cells.set(key, [location]);
  }
  return cells;
}

function Markers({ locations }: { locations: Location[] }) {
  const map = useMap();
  const [zoom, setZoom] = useState(map.getZoom());
  useMapEvent("zoomend", () => setZoom(map.getZoom()));
  useEffect(() => {
    map.closePopup();
    map.fitBounds(bounds(locations), { padding: [35, 35], maxZoom: 16, animate: false });
  }, [map, locations]);

  return Array.from(groupNearby(map, zoom, locations), ([key, group]) => {
    const box = bounds(group);
    const count = group.length;
    const canZoom = count > 1 && zoom < map.getMaxZoom() && !box.getNorthEast().equals(box.getSouthWest());
    const size = count > 1 ? 38 : 26;
    const title = count === 1 ? group[0].name : `${count} locations${canZoom ? " · Zoom in" : ""}`;
    return (
      <Marker key={key + title} position={box.getCenter()} title={title}
        icon={divIcon({ className: styles.marker, iconSize: [size, size], html: count > 1 ? String(count) : "" })}
        eventHandlers={guideMarkerEvents(title, canZoom ? () => map.fitBounds(box, { padding: [42, 42] }) : undefined)}>
        {!canZoom && <Popup maxHeight={200} minWidth={200}>
          {group.map(place => (
            <div className={styles.popup} key={place.name + place.address}>
              <a href={place.url} target="_blank" rel="noopener noreferrer">{place.name} ↗</a>
              <span>{place.sector} · {"grades" in place ? "Grades " + place.grades : place.kind}</span>
              {"kind" in place && <>
                <span>{place.maRank ? `#${place.maRank} in MA` : "Not listed"} · EduRank 2026{place.ivyLeague && " · Ivy League"}</span>
                <span>Known for <a href={place.programUrl} target="_blank" rel="noopener noreferrer">{place.knownFor}</a></span>
              </>}
              <span>{place.address}, {place.city}</span>
              <a href={directions(place)} target="_blank" rel="noopener noreferrer">Directions ↗</a>
            </div>
          ))}
        </Popup>}
      </Marker>
    );
  });
}

export default function EducationMap({ locations }: { locations: Location[] }) {
  return (
    <div className={styles.map} role="region" aria-label="Education map">
      <MapContainer center={[42.36, -71.08]} zoom={10} maxZoom={18} scrollWheelZoom={false}>
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
        <Markers locations={locations} />
      </MapContainer>
    </div>
  );
}
