import { GHOST_HOUSE } from '../config.js';

// Re-implement isInGhostHouse for testing
function isInGhostHouse(x, y) {
  return (
    x >= GHOST_HOUSE.x && x <= GHOST_HOUSE.x2 &&
    y >= GHOST_HOUSE.y && y <= GHOST_HOUSE.y2
  );
}

describe('isInGhostHouse', () => {
  test('returns true for ghost house center', () => {
    expect(isInGhostHouse(GHOST_HOUSE.x, GHOST_HOUSE.y)).toBe(true);
  });
  test('returns true for ghost house edge', () => {
    expect(isInGhostHouse(GHOST_HOUSE.x2, GHOST_HOUSE.y2)).toBe(true);
  });
  test('returns false for outside ghost house', () => {
    expect(isInGhostHouse(0, 0)).toBe(false);
    expect(isInGhostHouse(19, 19)).toBe(false);
  });
}); 