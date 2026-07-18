export type WeeklyContext =
  | "Above Weekly VAH"
  | "Inside Weekly Value"
  | "Below Weekly VAL";

export type OpenLocation =
  | "Above Yesterday High"
  | "Inside Yesterday Range"
  | "Below Yesterday Low";

export type OvernightInventory =
  | "Long"
  | "Balanced"
  | "Short";

export type EdgefulBias =
  | "Bullish"
  | "Neutral"
  | "Bearish";

export interface MorningScanData {
  weeklyContext: WeeklyContext | "";
  openLocation: OpenLocation | "";
  overnightInventory: OvernightInventory | "";
  newsToday: "Yes" | "No" | "";
  edgefulBias: EdgefulBias | "";
}