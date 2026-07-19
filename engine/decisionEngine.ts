import { MarketFacts } from "../types/MorningScan";

export interface Recommendation {
  environment: "Trending" | "Rotation" | "Neutral";

  confidence: number;

  setup: string;

  direction: "Long" | "Short" | "Neutral";

  status: "WAIT" | "READY" | "INVALID";

  reason: string;

  nextDecisionLevel: string;

  trendScore: number;
}

export function analyzeMorningScan(
  facts: MarketFacts
): Recommendation {

  let trendScore = 0;

  // Weekly Context
  if (facts.weeklyContext === "Above Weekly VAH")
    trendScore += 2;

  if (facts.weeklyContext === "Below Weekly VAL")
    trendScore += 2;

  // Opening Location
  if (facts.openLocation !== "Inside Yesterday Range")
    trendScore += 1;

  // Overnight Inventory
  if (facts.overnightInventory !== "Balanced")
    trendScore += 1;

  // News
  if (facts.newsToday === "Yes")
    trendScore += 1;

  // Edgeful Bias
  if (facts.edgefulBias !== "Neutral")
    trendScore += 1;

  let environment:
    | "Trending"
    | "Rotation"
    | "Neutral";

  if (trendScore >= 6)
    environment = "Trending";
  else if (trendScore <= 2)
    environment = "Rotation";
  else
    environment = "Neutral";

  let recommendation: Recommendation = {
    environment,
    confidence: Math.min(95, trendScore * 15 + 20),
    setup: "",
    direction: "Neutral",
    status: "WAIT",
    reason: "",
    nextDecisionLevel: "",
    trendScore,
  };

  if (environment === "Trending") {

    recommendation.setup =
      "Opening Drive Continuation";

    recommendation.direction =
      facts.edgefulBias === "Bearish"
        ? "Short"
        : "Long";

    recommendation.reason =
      "Strong directional conditions detected.";

    recommendation.nextDecisionLevel =
      "Opening Range High / Low";

  }

  else if (environment === "Rotation") {

    recommendation.setup =
      "Previous Day Value Reversal";

    recommendation.direction = "Neutral";

    recommendation.reason =
      "Balanced auction likely.";

    recommendation.nextDecisionLevel =
      "Previous Day VAH / VAL";

  }

  else {

    recommendation.setup =
      "Wait for Confirmation";

    recommendation.direction = "Neutral";

    recommendation.reason =
      "Insufficient directional evidence.";

    recommendation.nextDecisionLevel =
      "Developing POC";

  }

  return recommendation;

}
