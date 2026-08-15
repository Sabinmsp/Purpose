"use client";

import { useGame } from "@/components/GameProvider";

export default function MissionCard() {
  const { location, mission, status, startMission, completeMission } = useGame();
  const percent = Math.round((mission.progress / mission.target) * 100);

  return (
    <section className="mx-4 mt-3 rounded-2xl border border-white/8 bg-[#12141c] p-3.5">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-zinc-500">
        CURRENT MISSION
      </p>
      <h2 className="mt-1 text-[16px] font-semibold text-white">{mission.title}</h2>
      <p className="mt-0.5 text-[12px] text-zinc-400">{mission.description}</p>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, background: location.accent }}
        />
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-400">
        <span>
          {mission.progress} / {mission.target}
        </span>
        <span>
          +{mission.xpReward} XP · +{mission.coinReward} Coins
        </span>
      </div>

      {status === "idle" ? (
        <button
          type="button"
          onClick={startMission}
          className="mt-3 w-full rounded-xl py-2.5 text-[12px] font-semibold tracking-[0.16em] text-[#0b0d12]"
          style={{ background: location.accent }}
        >
          CONTINUE MISSION
        </button>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-2">
          <div
            className="rounded-xl border py-2.5 text-center text-[12px] font-semibold tracking-[0.16em]"
            style={{ borderColor: location.accent, color: location.accent }}
          >
            MISSION IN PROGRESS
          </div>
          <button
            type="button"
            onClick={completeMission}
            className="rounded-xl bg-white py-2.5 text-[12px] font-semibold tracking-[0.16em] text-[#0b0d12]"
          >
            COMPLETE MISSION
          </button>
        </div>
      )}
    </section>
  );
}
