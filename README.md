# Sabin-Game

A real-life pixel RPG where real-world actions become missions and progress toward personal goals.

This first version is a **web MVP**. It proves the core visual and gameplay loop: you are in a room, you have one current mission, and completing that mission moves A toward B.

## Current MVP features

- Mobile-phone-style interface, centered on desktop
- Four static pixel locations: Home, University, Gym, Pizza Shop / Work
- Compact player header (level, XP, streak, coins, gems)
- One current mission per location
- Continue Mission starts a local timer
- Complete Mission awards XP and coins and shows a short celebration
- Four Wins tiles: Mental, Physical, Purpose, Financial
- World, Missions, Journey, and Profile screens
- Phaser 3 character layer (placeholder sprite, idle bob, left/right arrows)

No accounts, GPS, databases, or APIs yet. Refreshing the page resets local state.

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- React
- Phaser 3
- Static TypeScript mock data

## Installation

```bash
npm install
```

## Running locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

University is selected first. You should see the university pixel room, the CareerOS mission, and be able to:

1. Press **Continue Mission**
2. Watch the timer
3. Press **Complete Mission**
4. Receive XP / coins
5. Switch to Gym from **World**

## Project structure

```text
src/
  app/
    page.tsx
    layout.tsx
  components/
    GameShell.tsx
    GameProvider.tsx
    Header.tsx
    LocationScene.tsx
    MissionCard.tsx
    FourWins.tsx
    BottomNavigation.tsx
    LocationSwitcher.tsx
  game/
    PhaserGame.tsx
    config.ts
    scenes/
      UniversityScene.ts
  data/
    locations.ts
    missions.ts
    player.ts
  types/
    game.ts
public/
  assets/
    locations/
      home.png
      university.png
      gym.png
      work.png
    character/
      sabin.png
```

## Image assets

Put room art here:

```text
public/assets/locations/home.png
public/assets/locations/university.png
public/assets/locations/gym.png
public/assets/locations/work.png
```

Put the header avatar here:

```text
public/assets/character/sabin.png
```

Do not regenerate the room images. Replace files in place if you have cleaner crops.

### Character sprite sheet

A usable idle / walk / typing / celebrate sprite sheet was **not** available for this MVP.

The Phaser layer currently draws a temporary placeholder character over the room image:

- File: `src/game/scenes/UniversityScene.ts`
- Replace that placeholder by loading a sprite sheet in Phaser
- Recommended animations: `idle`, `walk`, `typing`, `celebrate`

The location PNGs currently include a baked-in character in the artwork. Phase 2 should separate background rooms from the animated Sabin sprite.

## Planned roadmap

**Phase 1**  
Static rooms + missions

**Phase 2**  
Character sprite animation

**Phase 3**  
Automatic activity detection

**Phase 4**  
Life Engine A → B

**Phase 5**  
AI mission planning

**Phase 6**  
Mobile app
