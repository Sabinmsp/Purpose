"use client";

import { useGame } from "@/components/GameProvider";

export default function JourneyScreen() {
  const { player } = useGame();

  return (
    <section className="px-4 pb-4">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-zinc-500">
        JOURNEY
      </p>
      <h2 className="mt-1 text-[18px] font-semibold text-white">A → B</h2>
      <p className="mt-1 text-[13px] text-zinc-300">
        Focus on what you can control today.
      </p>

      <div className="mt-6 rounded-2xl border border-white/8 bg-[#12141c] p-4">
        <p className="text-[10px] tracking-[0.16em] text-zinc-500">CURRENT STATE — A</p>
        <p className="mt-1 text-[16px] font-semibold text-white">{player.currentState}</p>
      </div>

      <div className="flex justify-center py-3 text-zinc-500">↓</div>

      <div className="rounded-2xl border border-white/8 bg-[#12141c] p-4">
        <p className="text-[10px] tracking-[0.16em] text-zinc-500">TODAY&apos;S ACTIONS</p>
        <p className="mt-1 text-[14px] text-zinc-200">
          Do the current mission in the room you are in. Small reps move A toward B.
        </p>
      </div>

      <div className="flex justify-center py-3 text-zinc-500">↓</div>

      <div className="rounded-2xl border border-white/8 bg-[#12141c] p-4">
        <p className="text-[10px] tracking-[0.16em] text-zinc-500">FUTURE STATE — B</p>
        <p className="mt-1 text-[16px] font-semibold text-white">{player.futureState}</p>
      </div>

      <div className="mt-5">
        <div className="mb-1.5 flex items-center justify-between text-[11px] text-zinc-400">
          <span>Progress</span>
          <span>{player.journeyProgress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/8">
          <div
            className="h-full rounded-full bg-[#8b7cff]"
            style={{ width: `${player.journeyProgress}%` }}
          />
        </div>
        <p className="mt-2 text-[11px] text-zinc-500">
          Mock progress only. Not a scientific measure of your life.
        </p>
      </div>
    </section>
  );
}
