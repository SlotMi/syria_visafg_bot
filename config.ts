// Auto-generated configuration for VISAFG Turkey Syria AutoBot

export const config = {
  botName: "VISAFG Turkey Syria",
  country: "Syria",
  provider: "VISAFG",
  destination: "Turkey",
  loginUrl: "https://sy.visafg.com/ar/",
  centers: [
  "Damascus",
  "Aleppo"
],
  visaCategories: [
  "Tourist",
  "Business",
  "Family Visit",
  "Student",
  "Work",
  "Transit"
],
  defaultPolling: {
    minIntervalSeconds: 30,
    maxIntervalSeconds: 60,
  },
  alerts: {
    telegram: {
      supportUser: "iqrouter",
    },
    whatsapp: {
      supportNumber: "+201200655872",
    },
  },
} as const;

export type RouteConfig = typeof config;
