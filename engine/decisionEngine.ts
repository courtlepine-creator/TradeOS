import { MorningScanData } from "../types/MorningScan";

export function analyzeMorningScan(
  scan: MorningScanData
) {
  let trendScore = 0;

  if (scan.edgefulBias === "Bullish")
    trendScore += 2;

  if (scan.overnightInventory === "Long")
    trendScore += 1;

  if (scan.weeklyContext === "Above Weekly VAH")
    trendScore += 1;

  return {
    trendScore,
    environment:
      trendScore >= 3
        ? "Trending"
        : "Rotational",
  };
}