export interface MarketFacts {
  // Weekly Context
  weeklyContext:
    | "Above Weekly VAH"
    | "Inside Weekly Value"
    | "Below Weekly VAL";

  // Previous Day
  openLocation:
    | "Above Yesterday High"
    | "Inside Yesterday Range"
    | "Below Yesterday Low";

  // Overnight
  overnightInventory:
    | "Long"
    | "Balanced"
    | "Short";

  // News
  newsToday:
    | "Yes"
    | "No";

  // Bias
  edgefulBias:
    | "Bullish"
    | "Neutral"
    | "Bearish";
}

// Keep compatibility with the existing code while we transition.
export type MorningScanData = MarketFacts;
