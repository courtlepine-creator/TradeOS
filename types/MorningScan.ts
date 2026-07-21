export interface MarketFacts {
  // Weekly
  weeklyContext:
    | "Above Weekly VAH"
    | "Inside Weekly Value"
    | "Below Weekly VAL";

  weeklyPOCPosition?:
    | "Above"
    | "At"
    | "Below";

  // Previous Day
  openLocation:
    | "Above Yesterday High"
    | "Inside Yesterday Range"
    | "Below Yesterday Low";

  yesterdayPOCPosition?:
    | "Above"
    | "At"
    | "Below";

  // Overnight
  overnightInventory:
    | "Long"
    | "Balanced"
    | "Short";

  overnightExcess?:
    | "Yes"
    | "No";

  // Gap
  gapType?:
    | "Gap Up"
    | "Gap Down"
    | "No Gap";

  gapFilled?:
    | "Yes"
    | "No"
    | "Not Yet";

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

export type MorningScanData = MarketFacts;