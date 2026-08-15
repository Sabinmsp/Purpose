"use client";

import GameShell from "@/components/GameShell";
import { GameProvider } from "@/components/GameProvider";

export default function HomePage() {
  return (
    <GameProvider>
      <GameShell />
    </GameProvider>
  );
}
