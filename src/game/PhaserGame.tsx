"use client";

import { useEffect, useRef } from "react";
import type Phaser from "phaser";

type PhaserGameProps = {
  working: boolean;
};

export default function PhaserGame({ working }: PhaserGameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    let cancelled = false;

    async function start() {
      const PhaserLib = await import("phaser");
      const { createGameConfig } = await import("@/game/config");
      const { UniversityScene } = await import("@/game/scenes/UniversityScene");
      if (cancelled || !containerRef.current || gameRef.current) return;

      const config = createGameConfig(containerRef.current, [UniversityScene]);
      config.type = PhaserLib.AUTO;
      if (config.scale) {
        config.scale.mode = PhaserLib.Scale.FIT;
        config.scale.autoCenter = PhaserLib.Scale.CENTER_BOTH;
      }
      const game = new PhaserLib.Game(config);
      game.registry.set("working", working);
      gameRef.current = game;
    }

    void start();

    return () => {
      cancelled = true;
      gameRef.current?.destroy(true);
      gameRef.current = null;
    };
    // Mount once. Working state is pushed through the registry below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    gameRef.current?.registry.set("working", working);
  }, [working]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[46%]"
      aria-hidden="true"
    />
  );
}
