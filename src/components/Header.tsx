"use client";

import Image from "next/image";
import { useGame } from "@/components/GameProvider";

export default function Header() {
  const { player } = useGame();
  const xpPercent = Math.min(100, Math.round((player.xp / player.xpToNext) * 100));

  return (
    <header className="shrink-0 px-4 pt-4 pb-2">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src={player.avatar}
            alt={`${player.name} avatar`}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover ring-1 ring-white/15"
          />
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <h1 className="text-[15px] font-semibold tracking-[0.18em] text-white">
                {player.name}
              </h1>
              <span className="text-[11px] font-medium text-[#b7a8ff]">
                Level {player.level}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#f5a524]"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
              <span className="text-[10px] text-zinc-400">
                {player.xp} / {player.xpToNext}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 pt-0.5 text-[11px] font-medium text-zinc-200">
          <span className="flex items-center gap-1" title="Day streak">
            🔥 {player.streak}
          </span>
          <span className="flex items-center gap-1" title="Coins">
            🪙 {player.coins.toLocaleString()}
          </span>
          <span className="flex items-center gap-1" title="Gems">
            💎 {player.gems}
          </span>
        </div>
      </div>
    </header>
  );
}
