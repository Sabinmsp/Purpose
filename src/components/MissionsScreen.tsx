"use client";

import { useGame } from "@/components/GameProvider";
import { getLocation } from "@/data/locations";

export default function MissionsScreen() {
  const { missions, setLocation, setTab } = useGame();

  return (
    <section className="px-4 pb-4">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-zinc-500">
        MISSIONS
      </p>
      <h2 className="mt-1 text-[18px] font-semibold text-white">Today&apos;s quests</h2>
      <p className="mt-1 text-[12px] text-zinc-400">
        One current mission at a time. These are the four rooms of the day.
      </p>

      <div className="mt-4 space-y-3">
        {missions.map((mission) => {
          const location = getLocation(mission.locationId);
          const percent = Math.round((mission.progress / mission.target) * 100);
          return (
            <button
              key={mission.id}
              type="button"
              onClick={() => {
                setLocation(mission.locationId);
                setTab("home");
              }}
              className="w-full rounded-2xl border border-white/8 bg-[#12141c] p-3.5 text-left"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] tracking-[0.12em] text-zinc-500">
                    {location.icon} {location.name.toUpperCase()}
                  </p>
                  <h3 className="mt-1 text-[14px] font-semibold text-white">
                    {mission.title}
                  </h3>
                </div>
                <span className="text-[11px] text-zinc-400">
                  {mission.progress}/{mission.target}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${percent}%`, background: location.accent }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
