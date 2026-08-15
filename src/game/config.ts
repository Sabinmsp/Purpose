import type { Types } from "phaser";

export const GAME_WIDTH = 420;
export const GAME_HEIGHT = 220;

export function createGameConfig(
  parent: HTMLElement,
  scene: Types.Core.GameConfig["scene"],
): Types.Core.GameConfig {
  return {
    type: 0,
    parent,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: "transparent",
    transparent: true,
    audio: { noAudio: true },
    scale: {
      mode: 3,
      autoCenter: 1,
      width: GAME_WIDTH,
      height: GAME_HEIGHT,
    },
    physics: {
      default: "arcade",
      arcade: { gravity: { x: 0, y: 0 }, debug: false },
    },
    scene,
    render: {
      transparent: true,
      antialias: false,
    },
  };
}
