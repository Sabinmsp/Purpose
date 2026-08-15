"use client";

import BottomNavigation from "@/components/BottomNavigation";
import FourWins from "@/components/FourWins";
import Header from "@/components/Header";
import JourneyScreen from "@/components/JourneyScreen";
import LocationScene from "@/components/LocationScene";
import LocationSwitcher from "@/components/LocationSwitcher";
import MissionCard from "@/components/MissionCard";
import MissionsScreen from "@/components/MissionsScreen";
import ProfileScreen from "@/components/ProfileScreen";
import { useGame } from "@/components/GameProvider";

export default function GameShell() {
  const { tab, location, celebration, dismissCelebration } = useGame();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#05060a] sm:p-6">
      <div
        className="relative flex h-dvh w-full max-w-[440px] flex-col overflow-hidden bg-[#0b0d12] sm:h-[min(900px,100dvh)] sm:rounded-[28px] sm:border sm:border-white/10 sm:shadow-[0_0_80px_rgba(0,0,0,0.45)]"
        style={{ boxShadow: `inset 0 1px 0 ${location.accentSoft}` }}
      >
        <Header />

        <main className="min-h-0 flex-1 overflow-y-auto pb-3">
          {tab === "home" ? (
            <>
              <LocationScene />
              <p className="px-4 pt-2 text-[12px] text-zinc-400">
                Current activity:{" "}
                <span className="font-medium text-zinc-200">{location.activity}</span>
              </p>
              <MissionCard />
              <FourWins />
            </>
          ) : null}
          {tab === "world" ? <LocationSwitcher /> : null}
          {tab === "missions" ? <MissionsScreen /> : null}
          {tab === "journey" ? <JourneyScreen /> : null}
          {tab === "profile" ? <ProfileScreen /> : null}
        </main>

        <BottomNavigation />

        {celebration ? (
          <button
            type="button"
            onClick={dismissCelebration}
            className="absolute inset-0 z-30 flex items-center justify-center bg-black/60 px-8"
          >
            <div className="w-full rounded-2xl border border-amber-300/30 bg-[#16141c] px-6 py-8 text-center shadow-2xl">
              <p className="text-[11px] tracking-[0.22em] text-amber-200">
                {celebration.title}
              </p>
              <p className="mt-3 text-[22px] font-semibold text-white">
                +{celebration.xp} XP
              </p>
              <p className="mt-1 text-[16px] text-amber-300">
                +{celebration.coins} Coins
              </p>
            </div>
          </button>
        ) : null}
      </div>
    </div>
  );
}
