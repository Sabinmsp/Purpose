import type { FourWin, Player } from "@/types/game";

export const player: Player = {
  name: "SABIN",
  level: 7,
  xp: 320,
  xpToNext: 700,
  streak: 6,
  coins: 1250,
  gems: 45,
  avatar: "/assets/character/sabin.png",
  currentState: "Student / Current Work",
  futureState: "AI Engineer",
  journeyProgress: 38,
};

export const fourWins: FourWin[] = [
  { id: "mental", label: "Mental", icon: "🧠", current: 2, target: 3 },
  { id: "physical", label: "Physical", icon: "❤️", current: 1, target: 2 },
  { id: "purpose", label: "Purpose", icon: "🌱", current: 1, target: 1 },
  { id: "financial", label: "Financial", icon: "💰", current: 2, target: 3 },
];
