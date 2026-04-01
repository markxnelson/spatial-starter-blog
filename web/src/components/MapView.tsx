import { useEffect } from "react";
import { Circle, CircleMarker, GeoJSON, MapContainer, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import type { Feature, Geometry, Point, Polygon } from "geojson";
import type { LatLngBounds, LeafletMouseEvent, Map as LeafletMap } from "leaflet";

import { getFeatureCenter, parseLandmarkGeometry } from "../lib/geo";
import type { Landmark } from "../lib/types";

type MapViewProps = {
  landmarks: Landmark[];
  activeSearchFeature: Feature<Geometry> | null;
  nearestSearchRadius: number | null;
  onMapReady: (map: LeafletMap) => void;
  onPointSelected: (lng: number, lat: number) => void;
  onBoundsChanged: (bounds: LatLngBounds) => void;
};

function MapEvents(props: Omit<MapViewProps, "landmarks" | "activeSearchFeature" | "nearestSearchRadius">) {
  const map = useMap();

  useEffect(() => {
    props.onMapReady(map);
    props.onBoundsChanged(map.getBounds());
  }, [map, props]);

  useMapEvents({
    moveend(event) {
      props.onBoundsChanged(event.target.getBounds());
    },
    click(event: LeafletMouseEvent) {
      props.onPointSelected(event.latlng.lng, event.latlng.lat);
    }
  });

  return null;
}

export function MapView({
  landmarks,
  activeSearchFeature,
  nearestSearchRadius,
  onMapReady,
  onPointSelected,
  onBoundsChanged
}: MapViewProps) {
  const areaFeatures = landmarks.filter((landmark) => parseLandmarkGeometry(landmark.geometry).type !== "Point");
  const pointFeatures = landmarks.filter((landmark) => parseLandmarkGeometry(landmark.geometry).type === "Point");

  const activePoint =
    activeSearchFeature?.geometry.type === "Point"
      ? (activeSearchFeature as Feature<Point>)
      : null;

  return (
    <MapContainer
      center={[37.779, -122.437]}
      zoom={12}
      scrollWheelZoom
      className="map-shell"
    >
      <MapEvents
        onMapReady={onMapReady}
        onPointSelected={onPointSelected}
        onBoundsChanged={onBoundsChanged}
      />
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {activeSearchFeature && activeSearchFeature.geometry.type !== "Point" ? (
        <GeoJSON
          data={activeSearchFeature}
          style={() => ({
            color: "#f97316",
            weight: 2,
            fillColor: "#fb923c",
            fillOpacity: 0.08,
            dashArray: "8 6"
          })}
        />
      ) : null}

      {activePoint ? (
        <>
          {nearestSearchRadius ? (
            <Circle
              center={[activePoint.geometry.coordinates[1], activePoint.geometry.coordinates[0]]}
              radius={nearestSearchRadius}
              pathOptions={{
                color: "#f97316",
                weight: 2,
                fillColor: "#fdba74",
                fillOpacity: 0.12,
                dashArray: "10 6"
              }}
            />
          ) : null}
          <CircleMarker
            center={[activePoint.geometry.coordinates[1], activePoint.geometry.coordinates[0]]}
            radius={8}
            pathOptions={{
              color: "#ffffff",
              weight: 3,
              fillColor: "#c2410c",
              fillOpacity: 1
            }}
          >
            <Popup>
              <strong>Selected point</strong>
              <br />
              Nearest-neighbor query center
            </Popup>
          </CircleMarker>
        </>
      ) : null}

      {areaFeatures.map((landmark) => (
        <GeoJSON
          key={landmark.id}
          data={parseLandmarkGeometry(landmark.geometry) as Polygon}
          style={() => ({
            color: "#0f766e",
            weight: 2,
            fillColor: "#14b8a6",
            fillOpacity: 0.22
          })}
        >
          <Popup>
            <strong>{landmark.name}</strong>
            <br />
            {landmark.category}
          </Popup>
        </GeoJSON>
      ))}

      {pointFeatures.map((landmark) => {
        const feature = {
          type: "Feature",
          geometry: parseLandmarkGeometry(landmark.geometry),
          properties: {}
        } as Feature<Geometry>;
        const [lat, lng] = getFeatureCenter(feature);

        return (
          <CircleMarker
            key={landmark.id}
            center={[lat, lng]}
            radius={9}
            pathOptions={{
              color: "#ffffff",
              weight: 2,
              fillColor: "#ea580c",
              fillOpacity: 0.95
            }}
          >
            <Popup>
              <strong>{landmark.name}</strong>
              <br />
              {landmark.category}
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
