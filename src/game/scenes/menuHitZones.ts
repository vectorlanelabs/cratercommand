import type { VisualSystem } from '../types/GameTypes';

export const HI_RES_NAME_ZONE_X2 = 700;

/**
 * Right edge of the player-name tap zone for a slot row.
 *
 * classic/retroPixel/bananas draw the player name to the LEFT of the
 * controller box, so the name zone ends where the box begins (boxX). hiRes
 * draws the name INSIDE the card (card x88..872, name at x158 with an inline
 * hint), so the zone extends across the leading card area but must clear the
 * right-anchored value chip (chip right edge at x856, chip starts at roughly
 * x743 or later). 700 covers name + hint for long names and stays left of the
 * chip.
 */
export function nameZoneX2(visualSystem: VisualSystem, boxX: number): number {
  return visualSystem === 'hiRes' ? HI_RES_NAME_ZONE_X2 : boxX;
}
