import type { GSMData, CSVLine } from "@infrastructure/api";
import { extractCSVLines } from "./extractCSVLines";

type GeometryConfig = {
  type: "Point" | "LineString";
  coordinates: Array<keyof CSVLine>;
};

export const createGeoJSON = ({
  data,
  properties = [],
  geometry,
  sortBy,
}: {
  data?: GSMData[];
  properties?: Array<keyof CSVLine>;
  geometry: GeometryConfig;
  sortBy?: [keyof CSVLine];
}) => {
  const lines = extractCSVLines(data) ?? [];

  // ajout d'un systeme de tri en cour de developpement
  //   for (const key of sortBy ?? []) {
  //       if (key === 'time') {
  //         lines.sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())
  //       }
  //   }

  return {
    type: "FeatureCollection" as const,
    features: lines.map((line) => ({
      type: "Feature" as const,
      properties: properties.reduce<Record<string, any>>((acc, key) => {
        acc[key] = line[key];
        return acc;
      }, {}),
      geometry: {
        type: geometry.type,
        coordinates: geometry.coordinates.map((coord) => line[coord]),
      },
    })),
  };
};
