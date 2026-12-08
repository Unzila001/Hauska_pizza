// This basically has some temporary stuff that will need to go after we got our hands to that map
// Please remember to change location to some proper place and not on the middle of the road

import { useEffect, useRef } from "react";
import L from "leaflet";
import styled from "styled-components";
import { HAUSKA_MAP_PIN_SVG } from "@hauska/icons/HauskaMapPin";
import { observer } from "mobx-react-lite";
import { state } from "@hauska/state";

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

// Hauska Pizza proposed location
const TEMPORARY_LOCATION = [60.16995, 24.94056];

export const PizzaMap = observer(function PizzaMap() {
  const elementRef = useRef(null);

  // Read the saved restaurant name from MobX
  const restaurantName = state.restaurantSettings.restaurantName;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const map = L.map(element, {
      center: TEMPORARY_LOCATION,
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const tileLayer = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      },
    );

    // Leaflet creates the tile <img> elements itself, so add the native lazy
    // loading attributes before the tiles are inserted into the map.
    const createTile = tileLayer.createTile.bind(tileLayer);
    tileLayer.createTile = (coords, done) => {
      const tile = createTile(coords, done);
      tile.loading = "lazy";
      tile.decoding = "async";
      return tile;
    };

    tileLayer.addTo(map);

    const icon = L.divIcon({
      className: "hauska-map-pin",
      html: HAUSKA_MAP_PIN_SVG,
      iconSize: [42, 50],
      iconAnchor: [21, 50],
    });

    L.marker(TEMPORARY_LOCATION, {
      icon,
      title: `${restaurantName} location`,
      alt: `${restaurantName} location`,
    })
      .addTo(map)
      .bindTooltip(
        document.createTextNode(restaurantName).parentElement ??
          Object.assign(document.createElement("span"), {
            textContent: restaurantName,
          }),
        {
          permanent: true,
          direction: "bottom",
          offset: [0, 8],
          className: "hauska-map-tooltip",
        },
      );

    const resizeObserver = new ResizeObserver(() => map.invalidateSize());
    resizeObserver.observe(element);
    map.whenReady(() => map.invalidateSize());

    return () => {
      resizeObserver.disconnect();
      map.remove();
    };
  }, [restaurantName]);

  return (
    <MapCanvas aria-label={`${restaurantName} location map`}>
      <MapElement ref={elementRef} />
    </MapCanvas>
  );
});
