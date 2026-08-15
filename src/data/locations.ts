import type { Location } from "@/types/game";

export const locations: Location[] = [
  {
    id: "home",
    name: "Home",
    meaning: "Life + Recovery",
    icon: "🏠",
    image: "/assets/locations/home.png",
    activity: "Cooking dinner",
    activityLabel: "RECOVERY",
    mockTime: "9:15 PM",
    mockDuration: "7h",
    missionId: "live-with-discipline",
    accent: "#3dd68c",
    accentSoft: "rgba(61, 214, 140, 0.16)",
    winCategory: "purpose",
    activities: ["Cooking", "Laundry", "Shower", "Sleep"],
  },
  {
    id: "university",
    name: "University",
    meaning: "Learning + Future Building",
    icon: "🎓",
    image: "/assets/locations/university.png",
    activity: "Coding CareerOS",
    activityLabel: "FOCUSED",
    mockTime: "11:48 PM",
    mockDuration: "52m",
    missionId: "build-careeros",
    accent: "#8b7cff",
    accentSoft: "rgba(139, 124, 255, 0.16)",
    winCategory: "mental",
    activities: ["Coding", "AI Projects", "Assignments", "Study", "Job Applications"],
  },
  {
    id: "gym",
    name: "Gym",
    meaning: "Physical",
    icon: "💪",
    image: "/assets/locations/gym.png",
    activity: "Push Day",
    activityLabel: "WORKOUT",
    mockTime: "6:30 PM",
    mockDuration: "61m",
    missionId: "push-day",
    accent: "#ff7a45",
    accentSoft: "rgba(255, 122, 69, 0.16)",
    winCategory: "physical",
    activities: ["Workout", "Strength", "Cardio", "Stretch"],
  },
  {
    id: "work",
    name: "Pizza Shop",
    meaning: "Income + Responsibility",
    icon: "🍕",
    image: "/assets/locations/work.png",
    activity: "Making pizzas",
    activityLabel: "SHIFT",
    mockTime: "8:15 PM",
    mockDuration: "3h 24m",
    missionId: "complete-shift",
    accent: "#ff5c4d",
    accentSoft: "rgba(255, 92, 77, 0.16)",
    winCategory: "financial",
    activities: ["Prepare", "Cook", "Serve", "Clean"],
  },
];

export function getLocation(id: Location["id"]) {
  const location = locations.find((item) => item.id === id);
  if (!location) {
    throw new Error(`Unknown location: ${id}`);
  }
  return location;
}
