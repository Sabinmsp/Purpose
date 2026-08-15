"use client";

import Image from "next/image";
import { useGame } from "@/components/GameProvider";

export default function LocationSwitcher() {
  const { locations, location, setLocation, setTab } = useGame();

  return (
    <section className="px-4 pb-4">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-zinc-500">
        WORLD
      </p>
      <h2 className="mt-1 text-[18px] font-semibold text-white">Choose a location</h2>
      <p className="mt-1 text-[12px] text-zinc-400">
        A is where you are now. Switch rooms to focus on the next action.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3">
        {locations.map((item) => {
          const selected = item.id === location.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setLocation(item.id);
                setTab("home");
              }}
              className="overflow-hidden rounded-2xl border text-left"
              style={{
                borderColor: selected ? item.accent : "rgba(255,255,255,0.08)",
              }}
            >
              <div className="relative h-28">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="440px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" />
                <div className="absolute bottom-2 left-3 right-3">
                  <p className="text-[14px] font-semibold text-white">
                    {item.icon} {item.name}
                  </p>
                  <p className="text-[11px] text-zinc-300">{item.meaning}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
