"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { formatElapsed, useGame } from "@/components/GameProvider";

const PhaserGame = dynamic(() => import("@/game/PhaserGame"), {
  ssr: false,
});

export default function LocationScene() {
  const { location, status, elapsedSeconds } = useGame();
  const badgeTime =
    status === "in-progress" ? formatElapsed(elapsedSeconds) : location.mockDuration;

  return (
    <section className="px-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-[12px] font-medium tracking-[0.12em] text-zinc-300">
          <span className="mr-1">{location.icon}</span>
          {location.name.toUpperCase()} • {location.mockTime}
        </p>
        <p className="truncate text-[10px] text-zinc-500">{location.meaning}</p>
      </div>

      <div className="relative h-[min(42vh,280px)] min-h-[200px] overflow-hidden rounded-2xl border border-white/8 bg-black">
        <Image
          src={location.image}
          alt={`${location.name} pixel scene`}
          fill
          priority
          sizes="440px"
          className="object-cover object-[center_58%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />
        <PhaserGame working={status === "in-progress"} />
        <div
          className="absolute right-3 top-3 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] backdrop-blur-md"
          style={{
            color: location.accent,
            borderColor: location.accent,
            background: "rgba(8, 10, 16, 0.72)",
          }}
        >
          {location.activityLabel} • {badgeTime}
        </div>
        {status === "in-progress" ? (
          <div className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[10px] tracking-[0.14em] text-amber-200">
            SABIN IS WORKING
          </div>
        ) : null}
      </div>
    </section>
  );
}
