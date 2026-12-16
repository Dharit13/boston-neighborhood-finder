import type { LeafletEventHandlerFnMap, Marker } from "leaflet";

// Leaflet's div icons ignore alt text. Only markers with a bound popup
// handle Enter by default, and the numbered zoom groups have no popup.
export function guideMarkerEvents(label: string, zoom?: () => void): LeafletEventHandlerFnMap {
  return {
    add({ target }) {
      (target as Marker).getElement()?.setAttribute("aria-label", label);
    },
    ...(zoom && { click: zoom }),
    keydown({ target, originalEvent: event }) {
      if (event.key !== " " && !(zoom && event.key === "Enter")) return;
      event.preventDefault();
      const marker = target as Marker;
      if (zoom) {
        // Zooming replaces the cluster and its focused element.
        marker.getElement()?.closest<HTMLElement>(".leaflet-container")?.focus({ preventScroll: true });
        zoom();
      } else {
        marker.togglePopup();
      }
    },
  };
}
