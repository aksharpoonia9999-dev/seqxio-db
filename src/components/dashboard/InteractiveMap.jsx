"use client";

import { useEffect, useRef } from "react";

const MAPTILER_KEY = "5gcSRPyhOewL3EiX48MO";
const MAP_STYLE = "hybrid";
const STYLE_URL = `https://api.maptiler.com/maps/${MAP_STYLE}/style.json?key=${MAPTILER_KEY}`;

const POINTS = [
  [-74.0324, 40.7437],
  [-74.0431, 40.7282],
  [-74.0776, 40.7178],
  [-74.0445, 40.7357],
  [-74.0602, 40.7502],
  [-74.0121, 40.7061],
  [-74.0173, 40.7188],
  [-73.9857, 40.7484],
  [-73.9712, 40.7831],
  [-73.9442, 40.6782],
  [-73.9496, 40.7447],
  [-73.9215, 40.7678],
].map(([lng, lat]) => ({
  type: "Feature",
  properties: {},
  geometry: { type: "Point", coordinates: [lng, lat] },
}));

const MAPLIBRE_VERSION = "4.7.1";
let maplibrePromise;
const loadMapLibre = () => {
  if (typeof window === "undefined") return Promise.reject();
  if (window.maplibregl) return Promise.resolve(window.maplibregl);
  if (!maplibrePromise) {
    maplibrePromise = new Promise((resolve, reject) => {
      const base = `https://unpkg.com/maplibre-gl@${MAPLIBRE_VERSION}/dist`;
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = `${base}/maplibre-gl.css`;
      document.head.appendChild(css);

      const script = document.createElement("script");
      script.src = `${base}/maplibre-gl.js`;
      script.onload = () => resolve(window.maplibregl);
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  return maplibrePromise;
};

const InteractiveMap = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let map;
    let cancelled = false;

    loadMapLibre()
      .then((maplibregl) => {
        if (cancelled || !containerRef.current) return;

        map = new maplibregl.Map({
          container: containerRef.current,
          style: STYLE_URL,
          center: [-74.02, 40.73],
          zoom: 10.2,
          attributionControl: false,
        });

        map.addControl(
          new maplibregl.AttributionControl({ compact: true }),
          "bottom-left",
        );
        map.addControl(
          new maplibregl.NavigationControl({ showCompass: false }),
          "top-right",
        );

        map.on("error", (e) => console.error("Map error:", e.error || e));

        map.on("load", () => {
          map.resize();
          map.addSource("collections", {
            type: "geojson",
            data: { type: "FeatureCollection", features: POINTS },
            cluster: true,
            clusterRadius: 50,
            clusterMaxZoom: 14,
          });

          map.addLayer({
            id: "clusters",
            type: "circle",
            source: "collections",
            filter: ["has", "point_count"],
            paint: {
              "circle-color": [
                "step",
                ["get", "point_count"],
                "#4ade80",
                5,
                "#e0b84a",
                10,
                "#ef4444",
              ],
              "circle-opacity": 0.75,
              "circle-radius": [
                "step",
                ["get", "point_count"],
                18,
                5,
                26,
                10,
                34,
              ],
            },
          });

          map.addLayer({
            id: "cluster-count",
            type: "symbol",
            source: "collections",
            filter: ["has", "point_count"],
            layout: {
              "text-field": ["get", "point_count_abbreviated"],
              "text-font": ["Noto Sans Regular"],
              "text-size": 14,
              "text-allow-overlap": true,
            },
            paint: { "text-color": "#ffffff" },
          });

          map.addLayer({
            id: "point",
            type: "circle",
            source: "collections",
            filter: ["!", ["has", "point_count"]],
            paint: {
              "circle-color": "#4ade80",
              "circle-radius": 7,
              "circle-stroke-width": 2,
              "circle-stroke-color": "#ffffff",
            },
          });

          map.on("click", "clusters", async (e) => {
            const [feature] = map.queryRenderedFeatures(e.point, {
              layers: ["clusters"],
            });
            const zoom = await map
              .getSource("collections")
              .getClusterExpansionZoom(feature.properties.cluster_id);
            map.easeTo({ center: feature.geometry.coordinates, zoom });
          });

          map.on("mouseenter", "clusters", () => {
            map.getCanvas().style.cursor = "pointer";
          });
          map.on("mouseleave", "clusters", () => {
            map.getCanvas().style.cursor = "";
          });
        });
      })
      .catch((err) => console.error("Failed to load map:", err));

    return () => {
      cancelled = true;
      if (map) map.remove();
    };
  }, []);

  return (
    <div className="card bg-white flex flex-col p-3.75!">
      <h2 className="text-[18px] font-medium leading-100 sm:text-[19px]">
        Interactive Map
      </h2>
      <div className="relative mt-4 min-h-37.5 flex-1 overflow-hidden rounded-15">
        <div className="absolute inset-0">
          <div
            ref={containerRef}
            className="h-full w-full"
            role="region"
            aria-label="Map of active collection areas"
          />
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;
