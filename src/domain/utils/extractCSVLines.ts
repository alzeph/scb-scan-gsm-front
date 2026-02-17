import type { GSMData } from "@infrastructure/api";

export const extractCSVLines = (data?: GSMData[]) => {
  return data
    ?.flatMap((f) => f.gsm_scan.flatMap((g) => g.csv_lines))
    .filter((line) => line.lon != null && line.lat != null);
};
