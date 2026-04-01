import { useEffect, useRef, useState } from "react";
import type { Feature, Geometry } from "geojson";
import type { LatLngBounds, Map as LeafletMap } from "leaflet";

import { MapView } from "./components/MapView";
import { fetchLandmarksWithin, fetchNearbyLandmarks } from "./lib/api";
import { boundsToPolygon, initialSearchPolygon, pointFeatureFromCoordinates } from "./lib/geo";
import type { Landmark, SearchMode, SearchResultSet } from "./lib/types";

const modeCopy: Record<SearchMode, { title: string; description: string }> = {
  "initial-area": {
    title: "Initial Area",
    description: "Load landmarks inside the opening San Francisco polygon."
  },
  nearest: {
    title: "Nearest",
    description: "Click anywhere on the map to fetch the nearest landmarks to that point."
  },
  "area-search": {
    title: "Area Search",
    description: "Search the current map bounds with the selected spatial relation mask."
  }
};

function makeResultSet(mode: SearchMode, landmarks: Landmark[]): SearchResultSet {
  return {
    mode,
    title: modeCopy[mode].title,
    description: modeCopy[mode].description,
    landmarks
  };
}

export default function App() {
  const [searchResults, setSearchResults] = useState<SearchResultSet>(makeResultSet("initial-area", []));
  const [activeFeature, setActiveFeature] = useState<Feature<Geometry> | null>(initialSearchPolygon as Feature<Geometry>);
  const [nearestSearchRadius, setNearestSearchRadius] = useState<number | null>(null);
  const [mask, setMask] = useState("ANYINTERACT");
  const [distance, setDistance] = useState(2000);
  const [limit, setLimit] = useState(3);
  const [visibleBounds, setVisibleBounds] = useState<LatLngBounds | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    void loadInitialArea();
  }, []);

  async function loadInitialArea() {
    setLoading(true);
    setError(null);
    setActiveFeature(initialSearchPolygon as Feature<Geometry>);
    setNearestSearchRadius(null);

    try {
      const landmarks = await fetchLandmarksWithin(initialSearchPolygon as Feature<Geometry>, "ANYINTERACT");
      setSearchResults(makeResultSet("initial-area", landmarks));
      mapRef.current?.fitBounds([
        [37.75, -122.515],
        [37.808, -122.35]
      ]);
    } catch (requestError) {
      setError((requestError as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function handlePointSelected(longitude: number, latitude: number) {
    const point = pointFeatureFromCoordinates(longitude, latitude);
    setLoading(true);
    setError(null);
    setActiveFeature(point);
    setNearestSearchRadius(distance);

    try {
      const landmarks = await fetchNearbyLandmarks(point, distance, limit);
      setSearchResults(makeResultSet("nearest", landmarks));
    } catch (requestError) {
      setError((requestError as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function handleVisibleAreaSearch() {
    if (!visibleBounds) {
      return;
    }

    const polygon = boundsToPolygon(visibleBounds) as Feature<Geometry>;
    setLoading(true);
    setError(null);
    setActiveFeature(polygon);
    setNearestSearchRadius(null);

    try {
      const landmarks = await fetchLandmarksWithin(polygon, mask);
      setSearchResults(makeResultSet("area-search", landmarks));
    } catch (requestError) {
      setError((requestError as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <section className="hero-panel">
        <p className="eyebrow">Oracle Spatial Demo</p>
        <h1>San Francisco landmarks, GeoJSON APIs, and a small map-first UI.</h1>
        <p className="lede">
          This demo consumes the Spatial sample REST endpoints with a React + Leaflet frontend.
          Start with the opening polygon, click for nearest landmarks, and search whatever area is in view.
        </p>
      </section>

      <section className="workspace">
        <aside className="sidebar">
          <div className="control-card">
            <h2>Search Modes</h2>
            <p>{searchResults.description}</p>
            <button type="button" className="action-button action-button-secondary" onClick={() => void loadInitialArea()}>
              Reload Initial Area
            </button>
          </div>

          <div className="control-card">
            <h2>Nearest Landmark Settings</h2>
            <label>
              Distance (meters)
              <input
                type="number"
                min={100}
                step={100}
                value={distance}
                onChange={(event) => setDistance(Number(event.target.value))}
              />
            </label>
            <label>
              Result limit
              <input
                type="number"
                min={1}
                max={10}
                value={limit}
                onChange={(event) => setLimit(Number(event.target.value))}
              />
            </label>
            <p className="helper-text">Click the map to run the nearest-landmark query with the values above.</p>
          </div>

          <div className="control-card">
            <h2>Visible Area Search</h2>
            <label>
              Spatial mask
              <select value={mask} onChange={(event) => setMask(event.target.value)}>
                <option value="ANYINTERACT">ANYINTERACT</option>
                <option value="INSIDE">INSIDE</option>
              </select>
            </label>
            <button type="button" className="action-button" onClick={() => void handleVisibleAreaSearch()}>
              Search Visible Area
            </button>
            <p className="helper-text">
              Pan or zoom the map first, then search the current bounds with the selected mask.
            </p>
          </div>

          <div className="control-card result-card">
            <div className="result-header">
              <h2>{searchResults.title}</h2>
              <span>{searchResults.landmarks.length} results</span>
            </div>
            {loading ? <p>Loading spatial results...</p> : null}
            {error ? <p className="error-text">{error}</p> : null}
            {!loading && !error && searchResults.landmarks.length === 0 ? (
              <p>No landmarks matched this query.</p>
            ) : null}
            <ul className="result-list">
              {searchResults.landmarks.map((landmark) => (
                <li key={landmark.id}>
                  <strong>{landmark.name}</strong>
                  <span>{landmark.category}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="map-panel">
          <MapView
            landmarks={searchResults.landmarks}
            activeSearchFeature={activeFeature}
            nearestSearchRadius={nearestSearchRadius}
            onMapReady={(map) => {
              mapRef.current = map;
            }}
            onPointSelected={(lng, lat) => {
              void handlePointSelected(lng, lat);
            }}
            onBoundsChanged={setVisibleBounds}
          />
        </div>
      </section>
    </div>
  );
}
