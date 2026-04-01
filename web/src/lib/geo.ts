import type { Feature, Geometry, Polygon, Position } from "geojson";
import type { LatLngBounds } from "leaflet";

const INITIAL_WEST = -122.515;
const INITIAL_EAST = -122.35;
const INITIAL_SOUTH = 37.75;
const INITIAL_NORTH = 37.808;

export const initialSearchPolygon: Feature<Polygon> = {
  type: "Feature",
  properties: {
    label: "Initial San Francisco search area"
  },
  geometry: {
    type: "Polygon",
    coordinates: [[
      [INITIAL_WEST, INITIAL_SOUTH],
      [INITIAL_EAST, INITIAL_SOUTH],
      [INITIAL_EAST, INITIAL_NORTH],
      [INITIAL_WEST, INITIAL_NORTH],
      [INITIAL_WEST, INITIAL_SOUTH]
    ]]
  }
};

export function boundsToPolygon(bounds: LatLngBounds): Feature<Polygon> {
  const west = bounds.getWest();
  const east = bounds.getEast();
  const south = bounds.getSouth();
  const north = bounds.getNorth();

  return {
    type: "Feature",
    properties: {
      label: "Visible map area"
    },
    geometry: {
      type: "Polygon",
      coordinates: [[
        [west, south],
        [east, south],
        [east, north],
        [west, north],
        [west, south]
      ]]
    }
  };
}

export function pointFeatureFromCoordinates(longitude: number, latitude: number): Feature<Geometry> {
  return {
    type: "Feature",
    properties: {
      label: "Selected point"
    },
    geometry: {
      type: "Point",
      coordinates: [longitude, latitude]
    }
  };
}

export function geometryToString(feature: Feature<Geometry> | Geometry): string {
  return JSON.stringify("geometry" in feature ? feature.geometry : feature);
}

export function parseLandmarkGeometry(raw: string): Geometry {
  return JSON.parse(raw) as Geometry;
}

export function getFeatureCenter(feature: Feature<Geometry>): [number, number] {
  const geometry = feature.geometry;
  if (geometry.type === "Point") {
    const [lng, lat] = geometry.coordinates as Position;
    return [lat, lng];
  }

  const firstRing = geometry.type === "Polygon" ? geometry.coordinates[0] : [];
  const [lngTotal, latTotal] = firstRing.reduce(
    (sum, coordinate) => [sum[0] + coordinate[0], sum[1] + coordinate[1]],
    [0, 0]
  );
  return [latTotal / firstRing.length, lngTotal / firstRing.length];
}

