"use client";

import { useGame } from "@/components/GameProvider";
import type { TabId } from "@/types/game";

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "world", label: "World", icon: "◎" },
  { id: "missions", label: "Missions", icon: "☰" },
  { id: "journey", label: "Journey", icon: "↕" },
  { id: "profile", label: "Profile", icon: "☺" },
];

export default function BottomNavigation() {
  const { tab, setTab, location } = useGame();

  return (
    <nav className="mt-auto shrink-0 border-t border-white/8 bg-[#0d1018] px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2">
      <div className="grid grid-cols-5">
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className="flex flex-col items-center gap-0.5 py-1 text-[10px]"
              style={{ color: active ? location.accent : "#8b90a0" }}
            >
              <span className="text-[16px] leading-none">{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
