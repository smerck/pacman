import { CONFIG, GHOST_HOUSE } from './config.js';

// Pac-Man entity
export class Pacman {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.pixelX = x * CONFIG.CELL_SIZE;
        this.pixelY = y * CONFIG.CELL_SIZE;
        this.direction = { x: 0, y: 0 };
        this.nextDirection = { x: 0, y: 0 };
        this.mouthAngle = 0;
        this.mouthDirection = 1;
    }

    update(walls, isInGhostHouse) {
        // Always try to change direction if the new direction is valid
        if (this.nextDirection.x !== 0 || this.nextDirection.y !== 0) {
            const newX = this.x + this.nextDirection.x;
            const newY = this.y + this.nextDirection.y;
            
            if (this.isValidPosition(newX, newY, walls, isInGhostHouse)) {
                this.direction = { ...this.nextDirection };
            }
        }
        
        // Move Pac-Man smoothly
        const nextPixelX = this.pixelX + this.direction.x * CONFIG.MOVE_SPEED;
        const nextPixelY = this.pixelY + this.direction.y * CONFIG.MOVE_SPEED;
        
        // Check if next position would hit a wall
        const nextGridX = Math.round(nextPixelX / CONFIG.CELL_SIZE);
        const nextGridY = Math.round(nextPixelY / CONFIG.CELL_SIZE);
        
        if (this.isValidPosition(nextGridX, nextGridY, walls, isInGhostHouse)) {
            this.pixelX = nextPixelX;
            this.pixelY = nextPixelY;
            this.x = Math.round(this.pixelX / CONFIG.CELL_SIZE);
            this.y = Math.round(this.pixelY / CONFIG.CELL_SIZE);
        } else {
            // Stop moving if hitting wall and snap to grid
            this.direction = { x: 0, y: 0 };
            this.pixelX = this.x * CONFIG.CELL_SIZE;
            this.pixelY = this.y * CONFIG.CELL_SIZE;
        }
        
        // Animate Pac-Man's mouth
        this.mouthAngle += 0.1 * this.mouthDirection;
        if (this.mouthAngle >= 0.3 || this.mouthAngle <= 0) {
            this.mouthDirection *= -1;
        }
    }

    isValidPosition(x, y, walls, isInGhostHouse) {
        return x >= 0 && x < CONFIG.GRID_WIDTH && y >= 0 && y < CONFIG.GRID_HEIGHT && 
               !walls.some(wall => wall.x === x && wall.y === y) &&
               !isInGhostHouse(x, y);
    }

    reset(x, y) {
        this.x = x;
        this.y = y;
        this.pixelX = x * CONFIG.CELL_SIZE;
        this.pixelY = y * CONFIG.CELL_SIZE;
        this.direction = { x: 0, y: 0 };
        this.nextDirection = { x: 0, y: 0 };
        this.mouthAngle = 0;
        this.mouthDirection = 1;
    }
}

// Ghost entity
export class Ghost {
    constructor(name, color, x, y) {
        this.name = name;
        this.color = color;
        this.x = x;
        this.y = y;
        this.pixelX = x * CONFIG.CELL_SIZE;
        this.pixelY = y * CONFIG.CELL_SIZE;
        this.direction = { x: 0, y: 0 };
        this.nextDirection = { x: 0, y: 0 };
        this.mode = 'chase'; // chase, scatter, frightened
        this.frightenedTimer = 0;
        this.releaseTimer = null;
    }

    update(walls, pacman, powerMode, ghostReleaseTimers, index) {
        const now = Date.now();
        
        // Handle release timing
        if (index === 0) {
            // First ghost (Blinky) is always released
            if (this.releaseTimer === null) {
                this.releaseTimer = now;
            }
        } else {
            // Other ghosts are released after the previous ghost's timer + interval
            if (this.releaseTimer === null && ghostReleaseTimers[index-1] !== null && 
                (now - ghostReleaseTimers[index-1]) >= CONFIG.GHOST_RELEASE_INTERVAL) {
                this.releaseTimer = now;
            }
        }
        
        // If ghost is not released yet, keep it in the ghost house
        if (this.releaseTimer === null) {
            return;
        }
        
        // If ghost is in ghost house and just started moving, teleport it out
        if (this.isInGhostHouse(this.x, this.y) && this.direction.x === 0 && this.direction.y === 0) {
            this.x = 10; // Teleport to position just outside ghost house
            this.y = 8;
            this.pixelX = this.x * CONFIG.CELL_SIZE;
            this.pixelY = this.y * CONFIG.CELL_SIZE;
        }
        
        // Set ghost mode based on power mode
        if (powerMode) {
            this.mode = 'frightened';
            this.frightenedTimer = now;
        }
        
        // Always force a direction if stationary
        if (this.direction.x === 0 && this.direction.y === 0) {
            this.chooseDirection(walls, pacman);
        }
        
        if (this.isAtGridCenter()) {
            this.chooseDirection(walls, pacman);
        }
        
        const speed = this.mode === 'frightened' ? CONFIG.FRIGHTENED_GHOST_SPEED : CONFIG.GHOST_SPEED;
        const nextPixelX = this.pixelX + this.direction.x * speed;
        const nextPixelY = this.pixelY + this.direction.y * speed;
        const nextGridX = Math.round(nextPixelX / CONFIG.CELL_SIZE);
        const nextGridY = Math.round(nextPixelY / CONFIG.CELL_SIZE);
        
        if (this.isValidPosition(nextGridX, nextGridY, walls)) {
            this.pixelX = nextPixelX;
            this.pixelY = nextPixelY;
            this.x = Math.round(this.pixelX / CONFIG.CELL_SIZE);
            this.y = Math.round(this.pixelY / CONFIG.CELL_SIZE);
        } else {
            this.pixelX = this.x * CONFIG.CELL_SIZE;
            this.pixelY = this.y * CONFIG.CELL_SIZE;
            // Force a new direction if blocked
            this.chooseDirection(walls, pacman);
        }
    }

    isValidPosition(x, y, walls) {
        // Check if position is within bounds
        if (x < 0 || x >= CONFIG.GRID_WIDTH || y < 0 || y >= CONFIG.GRID_HEIGHT) {
            return false;
        }
        
        // Check if position is a wall
        if (walls.some(wall => wall.x === x && wall.y === y)) {
            return false;
        }
        
        // Ghosts can't enter the ghost house once they've left it
        if (this.isInGhostHouse(x, y)) {
            return false;
        }
        
        return true;
    }

    isInGhostHouse(x, y) {
        return (x >= GHOST_HOUSE.x && x <= GHOST_HOUSE.x2 && 
                y >= GHOST_HOUSE.y && y <= GHOST_HOUSE.y2);
    }

    isAtGridCenter() {
        const centerX = this.x * CONFIG.CELL_SIZE + CONFIG.CELL_SIZE / 2;
        const centerY = this.y * CONFIG.CELL_SIZE + CONFIG.CELL_SIZE / 2;
        const tolerance = CONFIG.GHOST_SPEED;
        
        return Math.abs(this.pixelX - centerX) < tolerance && 
               Math.abs(this.pixelY - centerY) < tolerance;
    }

    chooseDirection(walls, pacman) {
        const possibleDirections = [
            { x: 0, y: -1 }, // Up
            { x: 0, y: 1 },  // Down
            { x: -1, y: 0 }, // Left
            { x: 1, y: 0 }   // Right
        ];
        
        // Don't reverse direction (except when frightened or not moving)
        const oppositeDirection = { x: -this.direction.x, y: -this.direction.y };
        
        let validDirections = [];
        
        possibleDirections.forEach(dir => {
            // Skip if it's the opposite direction (unless frightened or not moving)
            if (this.mode !== 'frightened' && 
                this.direction.x !== 0 && this.direction.y !== 0 && 
                dir.x === oppositeDirection.x && dir.y === oppositeDirection.y) {
                return;
            }
            
            const newX = this.x + dir.x;
            const newY = this.y + dir.y;
            
            if (this.isValidPosition(newX, newY, walls)) {
                validDirections.push(dir);
            }
        });
        
        if (validDirections.length === 0) {
            return; // No valid directions
        }
        
        // Add randomness to ghost behavior
        const randomChance = Math.random();
        
        if (this.mode === 'frightened') {
            // When frightened, prioritize running away but add some randomness
            let bestDirection = null;
            let bestScore = -Infinity;
            
            validDirections.forEach(dir => {
                const newX = this.x + dir.x;
                const newY = this.y + dir.y;
                const distance = Math.sqrt((newX - pacman.x) ** 2 + (newY - pacman.y) ** 2);
                const score = distance + (Math.random() * 2 - 1); // Add small randomness
                
                if (score > bestScore) {
                    bestScore = score;
                    bestDirection = dir;
                }
            });
            
            if (bestDirection) {
                this.direction = bestDirection;
            }
        } else {
            // Normal chase mode with more sophisticated AI
            if (randomChance < 0.3) {
                // 30% chance to move randomly
                const randomIndex = Math.floor(Math.random() * validDirections.length);
                this.direction = validDirections[randomIndex];
            } else {
                // 70% chance to chase Pac-Man with some randomness
                let bestDirection = null;
                let bestScore = -Infinity;
                
                validDirections.forEach(dir => {
                    const newX = this.x + dir.x;
                    const newY = this.y + dir.y;
                    const distance = Math.sqrt((newX - pacman.x) ** 2 + (newY - pacman.y) ** 2);
                    const score = -distance + (Math.random() * 3 - 1.5); // Add randomness to chase
                    
                    if (score > bestScore) {
                        bestScore = score;
                        bestDirection = dir;
                    }
                });
                
                if (bestDirection) {
                    this.direction = bestDirection;
                }
            }
        }
        
        // If still no direction chosen, pick a random valid direction
        if (!this.direction || (this.direction.x === 0 && this.direction.y === 0)) {
            const randomIndex = Math.floor(Math.random() * validDirections.length);
            this.direction = validDirections[randomIndex];
        }
    }

    respawn() {
        this.x = 10; // Teleport to position outside ghost house
        this.y = 8;
        this.pixelX = this.x * CONFIG.CELL_SIZE;
        this.pixelY = this.y * CONFIG.CELL_SIZE;
        this.direction = { x: 0, y: 0 };
        this.mode = 'chase';
    }

    reset(x, y) {
        this.x = x;
        this.y = y;
        this.pixelX = x * CONFIG.CELL_SIZE;
        this.pixelY = y * CONFIG.CELL_SIZE;
        this.direction = { x: 0, y: 0 };
        this.nextDirection = { x: 0, y: 0 };
        this.mode = 'chase';
        this.frightenedTimer = 0;
        this.releaseTimer = null;
    }
} 