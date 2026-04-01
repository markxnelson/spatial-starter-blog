export type Landmark = {
  id: number;
  name: string;
  category: string;
  geometry: string;
};

export type SearchMode = "initial-area" | "nearest" | "area-search";

export type SearchResultSet = {
  mode: SearchMode;
  title: string;
  description: string;
  landmarks: Landmark[];
};

