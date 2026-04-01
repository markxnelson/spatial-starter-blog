import { geometryToString } from "./geo";
import type { Landmark } from "./types";
import type { Feature, Geometry } from "geojson";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:9002";

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function fetchLandmark(id: number): Promise<Landmark> {
  const response = await fetch(`${API_BASE_URL}/landmarks/${id}`);
  return readJson<Landmark>(response);
}

export async function fetchNearbyLandmarks(point: Feature<Geometry>, distance: number, limit: number): Promise<Landmark[]> {
  const params = new URLSearchParams({
    geometry: geometryToString(point),
    distance: String(distance),
    limit: String(limit)
  });
  const response = await fetch(`${API_BASE_URL}/landmarks/near?${params.toString()}`);
  return readJson<Landmark[]>(response);
}

export async function fetchLandmarksWithin(feature: Feature<Geometry>, mask: string): Promise<Landmark[]> {
  const response = await fetch(`${API_BASE_URL}/landmarks/within`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      geometry: geometryToString(feature),
      mask
    })
  });
  return readJson<Landmark[]>(response);
}

