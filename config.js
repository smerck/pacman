// Game Configuration
export const CONFIG = {
    // Canvas and rendering
    CANVAS_SIZE: 400,
    CELL_SIZE: 20,
    GRID_WIDTH: 20,
    GRID_HEIGHT: 20,
    
    // Game mechanics
    MOVE_INTERVAL: 16, // Milliseconds between moves (60fps)
    MOVE_SPEED: 2, // Pixels per frame for smooth movement
    GHOST_SPEED: 1.5, // Slightly slower than Pac-Man
    FRIGHTENED_GHOST_SPEED: 1.0, // Even slower when frightened
    POWER_MODE_DURATION: 10000, // 10 seconds of power mode
    GHOST_RELEASE_INTERVAL: 15000, // 15 seconds between ghost releases
    
    // Colors
    COLORS: {
        WALL: '#2121ff',
        DOT: '#ffff00',
        PACMAN: '#ffff00',
        PACMAN_POWER: '#ffffff',
        GHOST_FRIGHTENED: '#0000ff'
    }
};

// Game map (0 = empty, 1 = wall, 2 = dot, 3 = power pellet)
export const GAME_MAP = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,2,1,1,1,2,1,1,2,1,1,1,2,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,2,1,2,1,1,1,1,1,1,2,1,2,1,1,2,1],
    [1,2,2,2,2,1,2,2,2,1,1,2,2,2,1,2,2,2,2,1],
    [1,1,1,1,2,1,1,1,0,1,1,0,1,1,1,2,1,1,1,1],
    [0,0,0,1,2,1,0,0,0,0,0,0,0,0,1,2,1,0,0,0],
    [1,1,1,1,2,1,0,1,1,0,0,1,1,0,1,2,1,1,1,1],
    [0,0,0,0,2,0,0,1,0,0,0,0,1,0,0,2,0,0,0,0],
    [0,0,0,0,2,0,0,1,0,0,0,0,1,0,0,2,0,0,0,0],
    [1,1,1,1,2,1,0,1,1,1,1,1,1,0,1,2,1,1,1,1],
    [0,0,0,1,2,1,0,0,0,0,0,0,0,0,1,2,1,0,0,0],
    [1,1,1,1,2,1,0,1,1,1,1,1,1,0,1,2,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,2,1,1,1,2,1,1,2,1,1,1,2,1,1,2,1],
    [1,2,2,1,2,2,2,2,2,0,0,2,2,2,2,2,1,2,2,1],
    [1,1,2,1,2,1,2,1,1,1,1,1,1,2,1,2,1,2,1,1],
    [1,2,2,2,2,1,2,2,2,1,1,2,2,2,1,2,2,2,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Power pellet positions (corners of the maze)
export const POWER_PELLET_POSITIONS = [
    { x: 1, y: 1 },   // Top-left
    { x: 18, y: 1 },  // Top-right
    { x: 1, y: 18 },  // Bottom-left
    { x: 18, y: 18 }  // Bottom-right
];

// Ghost definitions
export const GHOST_TYPES = [
    { name: 'Blinky', color: '#ff0000', x: 10, y: 9 },    // Red ghost
    { name: 'Pinky', color: '#ff69b4', x: 9, y: 9 },     // Hot pink ghost
    { name: 'Inky', color: '#00ffff', x: 10, y: 10 },    // Cyan ghost
    { name: 'Clyde', color: '#ffa500', x: 9, y: 10 }     // Orange ghost
];

// Ghost house area
export const GHOST_HOUSE = { x: 9, y: 9, x2: 10, y2: 10 }; 