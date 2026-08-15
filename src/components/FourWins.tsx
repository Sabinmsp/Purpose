"use client";

import { useGame } from "@/components/GameProvider";

export default function FourWins() {
  const { fourWins } = useGame();

  return (
    <section className="mx-4 mt-3 grid grid-cols-4 gap-2">
      {fourWins.map((win) => {
        const percent = Math.round((win.current / win.target) * 100);
        return (
          <div
            key={win.id}
            className="rounded-xl border border-white/8 bg-[#12141c] px-1.5 py-2 text-center"
          >
            <div className="text-[14px]">{win.icon}</div>
            <p className="mt-0.5 text-[9px] font-medium tracking-[0.08em] text-zinc-400">
              {win.label}
            </p>
            <p className="text-[11px] font-semibold text-zinc-100">
              {win.current} / {win.target}
            </p>
            <div className="mx-auto mt-1.5 h-1 w-full max-w-[42px] overflow-hidden rounded-full bg-white/8">
              <div
                className="h-full rounded-full bg-zinc-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}
