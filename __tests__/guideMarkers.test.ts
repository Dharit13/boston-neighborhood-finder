import "@testing-library/jest-dom";
import { fireEvent } from "@testing-library/react";
import { divIcon, map, marker } from "leaflet";
import { guideMarkerEvents } from "@/components/guide/guideMarkerEvents";

it("names custom pins and activates zoom groups with Enter and Space", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const center = [42.36, -71.08] as const;
  const leaflet = map(host).setView([...center], 12);
  try {
    const zoom = jest.fn();
    const pin = marker([...center], { icon: divIcon({ html: "3" }) })
      .on(guideMarkerEvents("Zoom in to 3 locations", zoom)).addTo(leaflet);
    const button = pin.getElement()!;
    expect(button).toHaveAccessibleName("Zoom in to 3 locations");
    fireEvent.keyDown(button, { key: "Enter" });
    fireEvent.keyDown(button, { key: " " });
    fireEvent.keyDown(button, { key: "ArrowRight" });
    expect(zoom).toHaveBeenCalledTimes(2);
    expect(host).toHaveFocus();
    const hospital = marker([...center], { icon: divIcon({ html: "H" }) })
      .on(guideMarkerEvents("Local hospital")).bindPopup("Directions").addTo(leaflet);
    expect(hospital.getElement()).toHaveAccessibleName("Local hospital");
    fireEvent.keyDown(hospital.getElement()!, { key: " " });
    expect(hospital.isPopupOpen()).toBe(true);
  } finally {
    leaflet.remove();
    host.remove();
  }
});
