import { Pacman, Ghost } from '../entities.js';
import { CONFIG, GHOST_HOUSE } from '../config.js';

describe('Pacman', () => {
  test('initializes at correct position', () => {
    const p = new Pacman(5, 7);
    expect(p.x).toBe(5);
    expect(p.y).toBe(7);
    expect(p.pixelX).toBe(5 * CONFIG.CELL_SIZE);
    expect(p.pixelY).toBe(7 * CONFIG.CELL_SIZE);
  });

  test('reset sets position and direction', () => {
    const p = new Pacman(1, 1);
    p.reset(3, 4);
    expect(p.x).toBe(3);
    expect(p.y).toBe(4);
    expect(p.direction).toEqual({ x: 0, y: 0 });
    expect(p.nextDirection).toEqual({ x: 0, y: 0 });
  });

  test('isValidPosition returns false for wall', () => {
    const p = new Pacman(0, 0);
    const walls = [{ x: 2, y: 2 }];
    const isInGhostHouse = () => false;
    expect(p.isValidPosition(2, 2, walls, isInGhostHouse)).toBe(false);
  });

  test('isValidPosition returns false for ghost house', () => {
    const p = new Pacman(0, 0);
    const walls = [];
    const isInGhostHouse = (x, y) => x === 9 && y === 9;
    expect(p.isValidPosition(9, 9, walls, isInGhostHouse)).toBe(false);
  });
});

describe('Ghost', () => {
  test('initializes at correct position', () => {
    const g = new Ghost('Testy', '#fff', 2, 3);
    expect(g.x).toBe(2);
    expect(g.y).toBe(3);
    expect(g.pixelX).toBe(2 * CONFIG.CELL_SIZE);
    expect(g.pixelY).toBe(3 * CONFIG.CELL_SIZE);
    expect(g.mode).toBe('chase');
  });

  test('reset sets position and mode', () => {
    const g = new Ghost('Testy', '#fff', 1, 1);
    g.reset(4, 5);
    expect(g.x).toBe(4);
    expect(g.y).toBe(5);
    expect(g.mode).toBe('chase');
    expect(g.direction).toEqual({ x: 0, y: 0 });
  });

  test('isInGhostHouse returns true for ghost house', () => {
    const g = new Ghost('Testy', '#fff', 9, 9);
    expect(g.isInGhostHouse(GHOST_HOUSE.x, GHOST_HOUSE.y)).toBe(true);
  });

  test('isValidPosition returns false for wall', () => {
    const g = new Ghost('Testy', '#fff', 0, 0);
    const walls = [{ x: 2, y: 2 }];
    expect(g.isValidPosition(2, 2, walls)).toBe(false);
  });

  test('isValidPosition returns false for ghost house', () => {
    const g = new Ghost('Testy', '#fff', 0, 0);
    const walls = [];
    expect(g.isValidPosition(GHOST_HOUSE.x, GHOST_HOUSE.y, walls)).toBe(false);
  });
}); 