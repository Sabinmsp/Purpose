import type { Mission } from "@/types/game";

export const missions: Mission[] = [
  {
    id: "live-with-discipline",
    locationId: "home",
    title: "Live With Discipline",
    description: "Keep the basics strong so tomorrow starts clean.",
    progress: 2,
    target: 4,
    xpReward: 80,
    coinReward: 30,
    tasks: [
      { id: "cook", label: "Cook meal" },
      { id: "laundry", label: "Do laundry" },
      { id: "shower", label: "Shower" },
      { id: "sleep", label: "Sleep on time" },
    ],
  },
  {
    id: "build-careeros",
    locationId: "university",
    title: "Build CareerOS",
    description: "Build job matching functionality",
    progress: 3,
    target: 5,
    xpReward: 120,
    coinReward: 50,
    tasks: [
      { id: "research", label: "Research and plan" },
      { id: "feature", label: "Build feature" },
      { id: "ai", label: "AI integration" },
      { id: "testing", label: "Testing" },
      { id: "deploy", label: "Deploy" },
    ],
  },
  {
    id: "push-day",
    locationId: "gym",
    title: "Push Day",
    description: "Train chest, shoulders, and triceps with intent.",
    progress: 3,
    target: 5,
    xpReward: 100,
    coinReward: 40,
    tasks: [
      { id: "warmup", label: "Warm up" },
      { id: "chest", label: "Chest" },
      { id: "shoulders", label: "Shoulders" },
      { id: "triceps", label: "Triceps" },
      { id: "stretch", label: "Stretch" },
    ],
  },
  {
    id: "complete-shift",
    locationId: "work",
    title: "Complete Shift",
    description: "Finish the pizza shop shift with a clean station.",
    progress: 3,
    target: 5,
    xpReward: 90,
    coinReward: 70,
    tasks: [
      { id: "prep", label: "Prep ingredients" },
      { id: "pizzas", label: "Make pizzas" },
      { id: "serve", label: "Serve customers" },
      { id: "clean", label: "Clean station" },
      { id: "finish", label: "Finish shift" },
    ],
  },
];

export function getMission(id: string) {
  const mission = missions.find((item) => item.id === id);
  if (!mission) {
    throw new Error(`Unknown mission: ${id}`);
  }
  return mission;
}
