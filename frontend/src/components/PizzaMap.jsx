import { useEffect, useRef } from "react";
import L from "leaflet";
import styled from "styled-components";

const MapCanvas = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  background: var(--skeleton-map);
`;

const MapElement = styled.div`
  width: 100%;
  height: 100%;
`;

const HauskaMarker = `
<svg width="42" height="50" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M21 0C9.4 0 0 9.4 0 21c0 15.4 21 29 21 29s21-13.6 21-29C42 9.4 32.6 0 21 0Z" fill="#ec4569"/>
  <circle cx="21" cy="21" r="7.5" fill="white"/>
</svg>
`;

const TEMPORARY_LOCATION = [60.1699, 24.9384];

export function PizzaMap() {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const map = L.map(element, {
      center: TEMPORARY_LOCATION,
      zoom: 13,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const icon = L.divIcon({
      className: "hauska-map-pin",
      html: HauskaMarker,
      iconSize: [42, 50],
      iconAnchor: [21, 50],
    });

    L.marker(TEMPORARY_LOCATION, { icon, keyboard: false })
      .addTo(map)
      .bindTooltip("Hauska Pizza", {
        permanent: true,
        direction: "bottom",
        offset: [0, 8],
        className: "hauska-map-tooltip",
      });

    const resizeObserver = new ResizeObserver(() => map.invalidateSize());
    resizeObserver.observe(element);
    map.whenReady(() => map.invalidateSize());

    return () => {
      resizeObserver.disconnect();
      map.remove();
    };
  }, []);

  return (
    <MapCanvas aria-label="Hauska Pizza location map">
      <MapElement ref={elementRef} />
    </MapCanvas>
  );
}
