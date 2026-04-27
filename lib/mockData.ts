// All illustrative figures live here. Numbers are mutually consistent —
// e.g. signups across territories sum to total signups, redemption rate
// matches code-issued vs code-redeemed, etc.

export type TerritoryKey = "all" | "uk" | "spain" | "south-africa" | "brazil" | "middle-east";

export const TERRITORIES: { key: TerritoryKey; label: string }[] = [
  { key: "all", label: "All Territories" },
  { key: "uk", label: "United Kingdom" },
  { key: "spain", label: "Spain" },
  { key: "south-africa", label: "South Africa" },
  { key: "brazil", label: "Brazil" },
  { key: "middle-east", label: "Middle East" },
];

// Plays per day over 30 days, gently trending up with weekend peaks.
// Generated to look organic — small troughs midweek, peaks on weekends.
export const PLAYS_PER_DAY = [
  { day: "01", plays: 142 }, { day: "02", plays: 156 }, { day: "03", plays: 138 },
  { day: "04", plays: 184 }, { day: "05", plays: 312 }, { day: "06", plays: 298 },
  { day: "07", plays: 167 }, { day: "08", plays: 178 }, { day: "09", plays: 195 },
  { day: "10", plays: 203 }, { day: "11", plays: 221 }, { day: "12", plays: 367 },
  { day: "13", plays: 342 }, { day: "14", plays: 198 }, { day: "15", plays: 215 },
  { day: "16", plays: 234 }, { day: "17", plays: 248 }, { day: "18", plays: 261 },
  { day: "19", plays: 412 }, { day: "20", plays: 389 }, { day: "21", plays: 226 },
  { day: "22", plays: 251 }, { day: "23", plays: 267 }, { day: "24", plays: 284 },
  { day: "25", plays: 295 }, { day: "26", plays: 458 }, { day: "27", plays: 423 },
  { day: "28", plays: 247 }, { day: "29", plays: 271 }, { day: "30", plays: 296 },
];

export const TOTAL_PLAYS = PLAYS_PER_DAY.reduce((s, d) => s + d.plays, 0); // ~7,800
export const UNIQUE_PLAYERS = 4_280;
export const AVG_SESSION_SECONDS = 184;
export const REPEAT_PLAY_RATE = 0.42;

// Lead generation by territory — sums to total signups.
export const SIGNUPS_BY_TERRITORY = [
  { territory: "United Kingdom", signups: 612, conversionRate: 0.41 },
  { territory: "Spain", signups: 287, conversionRate: 0.38 },
  { territory: "South Africa", signups: 198, conversionRate: 0.34 },
  { territory: "Brazil", signups: 412, conversionRate: 0.36 },
  { territory: "Middle East", signups: 156, conversionRate: 0.31 },
];

export const TOTAL_SIGNUPS = SIGNUPS_BY_TERRITORY.reduce((s, t) => s + t.signups, 0); // 1,665
export const PLAY_TO_SIGNUP_RATE = 0.39;

// Sales attribution — codes issued matches signups, redemption is a fraction.
export const CODES_ISSUED = TOTAL_SIGNUPS;
export const CODES_REDEEMED = 287;
export const REDEMPTION_RATE = CODES_REDEEMED / CODES_ISSUED; // ~17%
export const AVG_BASKET_SIZE = 18.40;
export const ATTRIBUTED_REVENUE = Math.round(CODES_REDEEMED * AVG_BASKET_SIZE); // ~5,281

// Distributor activations — fake live campaigns
export const ACTIVE_ACTIVATIONS = [
  { territory: "UK", location: "Manchester", partner: "ADN Group", campaign: "Track Day Activation", plays: 2_400, signups: 340, claims: 47, status: "Live" },
  { territory: "UK", location: "Silverstone", partner: "ADN Group", campaign: "Race Weekend QR", plays: 1_876, signups: 421, claims: 38, status: "Live" },
  { territory: "Spain", location: "Madrid", partner: "Hype Iberia", campaign: "Festival Series", plays: 1_245, signups: 198, claims: 22, status: "Live" },
  { territory: "Brazil", location: "Rio de Janeiro", partner: "Hype Brasil", campaign: "Vasco Match Day", plays: 3_120, signups: 412, claims: 51, status: "Live" },
  { territory: "Middle East", location: "Dubai", partner: "GCC Partners", campaign: "Gym Network Push", plays: 892, signups: 156, claims: 19, status: "Scheduled" },
  { territory: "South Africa", location: "Cape Town", partner: "ZA Distribution", campaign: "Summer Beach Series", plays: 1_456, signups: 198, claims: 24, status: "Planning" },
];

// Audience demographics — donut chart data
export const AUDIENCE_AGE = [
  { name: "16-24", value: 38 },
  { name: "25-34", value: 34 },
  { name: "35-44", value: 18 },
  { name: "45+", value: 10 },
];

export const AUDIENCE_GENDER = [
  { name: "Male", value: 64 },
  { name: "Female", value: 33 },
  { name: "Other / Prefer not", value: 3 },
];

export const AUDIENCE_DEVICE = [
  { name: "Mobile", value: 78 },
  { name: "Desktop", value: 17 },
  { name: "Tablet", value: 5 },
];

// CPA / ROI panel
export const ESTIMATED_CPA = 3.20;
export const BENCHMARK_LTV = 24.00;
export const IMPLIED_ROI = +(BENCHMARK_LTV / ESTIMATED_CPA).toFixed(1);

// Leaderboard mock — used in Hub
const FAKE_INITIALS = ["JMR", "AKL", "TPS", "BWN", "RXC", "LJK", "MOP", "VHQ", "DSE", "FNB",
                       "GTR", "ZAK", "EVE", "RIO", "OCT", "SAB", "NMK", "HRS", "BLZ", "CRX",
                       "PFL", "WND", "STM", "VEX", "ZRK", "DRA", "QNT", "VLT", "AMP", "FOX"];

export type LeaderboardEntry = { rank: number; initials: string; score: number; track: string; isYou: boolean };

export function makeLeaderboard(playerInitials: string | null, playerScore: number | null, playerTrack: string | null): LeaderboardEntry[] {
  const tracks = ["Le Mans", "Silverstone", "Monza"];
  const base: LeaderboardEntry[] = FAKE_INITIALS.map((initials, i) => ({
    rank: i + 1,
    initials,
    score: Math.round(4_650 - i * 78 - Math.random() * 30),
    track: tracks[i % 3],
    isYou: false,
  }));
  if (playerInitials && playerScore != null) {
    // Place player at rank ~234 (off the top page) but show in a separate "your position" callout.
    base.push({ rank: 234, initials: playerInitials, score: playerScore, track: playerTrack ?? "Le Mans", isYou: true });
  }
  return base;
}

// Prize tier copy
export const PRIZE_TIERS = {
  welcome: {
    title: "Welcome Reward",
    description: "20% off your first hype.com order",
    code: "HYPE20-RACER-X8K9",
    status: "Claimed",
  },
  digital: [
    { name: "Hype Racer wallpaper pack", unlock: "Beat all three tracks", unlocked: true },
    { name: "Exclusive racing livery", unlock: "Top 100 leaderboard", unlocked: true },
    { name: "Monthly Hype merch drop", unlock: "Sign up for newsletter", unlocked: false },
    { name: "Founder voice line pack", unlock: "Refer a friend", unlocked: false },
  ],
  monthly: [
    { rank: "#1", prize: "Silverstone track day experience" },
    { rank: "#2-3", prize: "Signed photograph from Bertrand Gachot" },
    { rank: "#4-7", prize: "Branded merchandise pack" },
    { rank: "#8-10", prize: "Hype taster pack (4 cans)" },
  ],
};
