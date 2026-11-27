export interface ScreenshotShot {
  key:
    | 'gpLab'
    | 'gpCombat'
    | 'gpRadar'
    | 'gpSnaplines'
    | 'gpPlayer'
    | 'gpDungeon'
    | 'gpFlight'
    | 'gpHeist'
    | 'gpArrest';
  file: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
  palette: 'lab' | 'red-combat' | 'map' | 'snap' | 'red-esp' | 'dungeon' | 'flight' | 'heist' | 'arrest';
}

const gameplay = '/images/gameplay';

/**
 * Main shot first (heist lobby / rr7). Order interleaved so similar scenes
 * (two heist-bag shots, two police shots, two vehicle ESP shots) are never adjacent.
 */
export const SCREENSHOT_RANK: ScreenshotShot[] = [
  {
    key: 'gpLab',
    file: 'rob-run-cheats-heist-lobby-esp.jpg',
    src: `${gameplay}/rob-run-cheats-heist-lobby-esp.jpg`,
    palette: 'lab',
    alt: 'ROB RUN Cheats heist ESP nameplate on a robber inside a glass lobby in Looty Bay',
    caption: 'Heist lobby ESP',
    captionDesc: 'Duffel bag run outside a glass storefront with robber ESP through the windows.',
  },
  {
    key: 'gpCombat',
    file: 'rob-run-cheats-vehicle-esp-street.jpg',
    src: `${gameplay}/rob-run-cheats-vehicle-esp-street.jpg`,
    palette: 'map',
    alt: 'ROB RUN Cheats vehicle ESP nameplate and distance on a sunny Looty Bay street',
    caption: 'Vehicle ESP street',
    captionDesc: 'Red player ESP and distance over a car ahead at a palm-lined crosswalk.',
  },
  {
    key: 'gpRadar',
    file: 'rob-run-cheats-ceiling-esp-interior.jpg',
    src: `${gameplay}/rob-run-cheats-ceiling-esp-interior.jpg`,
    palette: 'dungeon',
    alt: 'ROB RUN Cheats ceiling ESP wireframe showing a player name and distance through concrete',
    caption: 'Ceiling ESP',
    captionDesc: 'Red ESP outline and distance through a concrete interior toward the sky.',
  },
  {
    key: 'gpSnaplines',
    file: 'rob-run-cheats-police-arrest.jpg',
    src: `${gameplay}/rob-run-cheats-police-arrest.jpg`,
    palette: 'arrest',
    alt: 'ROB RUN Cheats police arrest scene with suspect tags beside a white sedan in Looty Bay',
    caption: 'Police arrest',
    captionDesc: 'Officer aiming at a kneeling suspect next to a white luxury car under palm trees.',
  },
  {
    key: 'gpPlayer',
    file: 'rob-run-cheats-skeleton-esp-firefight.jpg',
    src: `${gameplay}/rob-run-cheats-skeleton-esp-firefight.jpg`,
    palette: 'red-combat',
    alt: 'ROB RUN Cheats skeleton ESP and aim circle during a doorway firefight in Looty Bay',
    caption: 'Skeleton ESP firefight',
    captionDesc: 'Blue skeleton outline and damage readouts on a target through an open doorway.',
  },
  {
    key: 'gpDungeon',
    file: 'rob-run-cheats-alley-aim.jpg',
    src: `${gameplay}/rob-run-cheats-alley-aim.jpg`,
    palette: 'snap',
    alt: 'ROB RUN Cheats aim assist circle while aiming an assault rifle at a van in a Looty Bay alley',
    caption: 'Alley aim',
    captionDesc: 'Third-person aim circle on a black van between palm trees and a monorail.',
  },
  {
    key: 'gpFlight',
    file: 'rob-run-cheats-heist-entry-markers.jpg',
    src: `${gameplay}/rob-run-cheats-heist-entry-markers.jpg`,
    palette: 'heist',
    alt: 'ROB RUN Cheats heist entry with distance markers at a concrete doorway in Looty Bay',
    caption: 'Heist entry markers',
    captionDesc: 'Tactical bag and SMG at a doorway with green distance markers nearby.',
  },
  {
    key: 'gpHeist',
    file: 'rob-run-cheats-police-street-esp.jpg',
    src: `${gameplay}/rob-run-cheats-police-street-esp.jpg`,
    palette: 'red-esp',
    alt: 'ROB RUN Cheats player ESP and aim overlay as a police character aims at a sedan',
    caption: 'Police street ESP',
    captionDesc: 'ESP tags and hit numbers over a target vehicle on a tropical Looty Bay block.',
  },
  {
    key: 'gpArrest',
    file: 'rob-run-cheats-vehicle-markers-chase.jpg',
    src: `${gameplay}/rob-run-cheats-vehicle-markers-chase.jpg`,
    palette: 'flight',
    alt: 'ROB RUN Cheats vehicle markers and ESP tags while aiming near parked cars in Looty Bay',
    caption: 'Vehicle markers',
    captionDesc: 'Green vehicle ESP labels and aim circle during a chase-ready street setup.',
  },
];

const ALT_BY_FILE = Object.fromEntries(SCREENSHOT_RANK.map((shot) => [shot.file, shot.alt]));
const ALT_BY_SRC = Object.fromEntries(SCREENSHOT_RANK.map((shot) => [shot.src, shot.alt]));
const PALETTE_BY_SRC = Object.fromEntries(SCREENSHOT_RANK.map((shot) => [shot.src, shot.palette]));

export function screenshotAlt(src: string, fallback = 'ROB RUN Cheats gameplay screenshot from Looty Bay'): string {
  if (!src) return fallback;
  const file = src.split('/').pop()?.replace(/-\d+\.webp$/i, '') ?? '';
  const withExt = file.includes('.') ? file : `${file}.jpg`;
  return ALT_BY_SRC[src] ?? ALT_BY_FILE[withExt] ?? ALT_BY_FILE[`${file}.jpg`] ?? fallback;
}

export function screenshotPalette(src: string): string {
  return PALETTE_BY_SRC[src] ?? src;
}

export function screenshotByRank(index = 0): ScreenshotShot {
  return SCREENSHOT_RANK[index] ?? SCREENSHOT_RANK[0]!;
}

export function screenshotForIndex(index: number): ScreenshotShot {
  return SCREENSHOT_RANK[index % SCREENSHOT_RANK.length]!;
}
