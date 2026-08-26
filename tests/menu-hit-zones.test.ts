import { describe, it, expect } from 'vitest';
import { nameZoneX2, HI_RES_NAME_ZONE_X2 } from '../src/game/scenes/menuHitZones';

describe('menuHitZones', () => {
  it('classic/retroPixel/bananas end the name zone at the controller box edge', () => {
    expect(nameZoneX2('classic', 280)).toBe(280);
    expect(nameZoneX2('retroPixel', 280)).toBe(280);
    expect(nameZoneX2('bananas', 280)).toBe(280);
  });

  it('hiRes extends the name zone past the name/hint but before the value chip', () => {
    const x2 = nameZoneX2('hiRes', 88);
    expect(x2).toBe(HI_RES_NAME_ZONE_X2);
    expect(x2).toBeGreaterThan(500);
    expect(x2).toBeLessThan(743);
  });
});
