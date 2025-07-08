import { CONFIG, GAME_MAP, POWER_PELLET_POSITIONS, GHOST_TYPES, GHOST_HOUSE } from '../config.js';

describe('config.js', () => {
  test('CONFIG constants are correct', () => {
    expect(CONFIG.CANVAS_SIZE).toBe(400);
    expect(CONFIG.CELL_SIZE).toBe(20);
    expect(CONFIG.GRID_WIDTH).toBe(20);
    expect(CONFIG.GRID_HEIGHT).toBe(20);
    expect(CONFIG.POWER_MODE_DURATION).toBe(10000);
  });

  test('GAME_MAP is a 20x20 array', () => {
    expect(GAME_MAP.length).toBe(20);
    GAME_MAP.forEach(row => expect(row.length).toBe(20));
  });

  test('POWER_PELLET_POSITIONS are in corners', () => {
    expect(POWER_PELLET_POSITIONS).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ x: 1, y: 1 }),
        expect.objectContaining({ x: 18, y: 1 }),
        expect.objectContaining({ x: 1, y: 18 }),
        expect.objectContaining({ x: 18, y: 18 })
      ])
    );
  });

  test('GHOST_TYPES contains four ghosts with correct names', () => {
    expect(GHOST_TYPES.length).toBe(4);
    const names = GHOST_TYPES.map(g => g.name);
    expect(names).toEqual(
      expect.arrayContaining(['Blinky', 'Pinky', 'Inky', 'Clyde'])
    );
  });

  test('GHOST_HOUSE is defined', () => {
    expect(GHOST_HOUSE).toHaveProperty('x');
    expect(GHOST_HOUSE).toHaveProperty('y');
    expect(GHOST_HOUSE).toHaveProperty('x2');
    expect(GHOST_HOUSE).toHaveProperty('y2');
  });
}); 