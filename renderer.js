import { CONFIG } from './config.js';

// Renderer class for handling all drawing operations
export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    // Clear the canvas
    clear() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, CONFIG.CANVAS_SIZE, CONFIG.CANVAS_SIZE);
    }

    // Draw walls
    drawWalls(walls) {
        this.ctx.fillStyle = CONFIG.COLORS.WALL;
        walls.forEach(wall => {
            this.ctx.fillRect(
                wall.x * CONFIG.CELL_SIZE, 
                wall.y * CONFIG.CELL_SIZE, 
                CONFIG.CELL_SIZE, 
                CONFIG.CELL_SIZE
            );
        });
    }

    // Draw dots
    drawDots(dots) {
        this.ctx.fillStyle = CONFIG.COLORS.DOT;
        dots.forEach(dot => {
            this.ctx.beginPath();
            this.ctx.arc(
                dot.x * CONFIG.CELL_SIZE + CONFIG.CELL_SIZE / 2,
                dot.y * CONFIG.CELL_SIZE + CONFIG.CELL_SIZE / 2,
                2,
                0,
                2 * Math.PI
            );
            this.ctx.fill();
        });
    }

    // Draw power pellets
    drawPowerPellets(powerPellets) {
        this.ctx.fillStyle = CONFIG.COLORS.DOT;
        powerPellets.forEach(pellet => {
            this.ctx.beginPath();
            this.ctx.arc(
                pellet.x * CONFIG.CELL_SIZE + CONFIG.CELL_SIZE / 2,
                pellet.y * CONFIG.CELL_SIZE + CONFIG.CELL_SIZE / 2,
                6,
                0,
                2 * Math.PI
            );
            this.ctx.fill();
        });
    }

    // Draw Pac-Man
    drawPacman(pacman, powerMode) {
        const centerX = pacman.pixelX + CONFIG.CELL_SIZE / 2;
        const centerY = pacman.pixelY + CONFIG.CELL_SIZE / 2;
        const radius = CONFIG.CELL_SIZE / 2 - 2;
        
        // Change color based on power mode
        this.ctx.fillStyle = powerMode ? CONFIG.COLORS.PACMAN_POWER : CONFIG.COLORS.PACMAN;
        this.ctx.beginPath();
        
        // Calculate mouth angle based on direction
        let startAngle = 0;
        let endAngle = 2 * Math.PI;
        
        if (pacman.direction.x === 1) { // Right
            startAngle = pacman.mouthAngle;
            endAngle = 2 * Math.PI - pacman.mouthAngle;
        } else if (pacman.direction.x === -1) { // Left
            startAngle = Math.PI + pacman.mouthAngle;
            endAngle = Math.PI - pacman.mouthAngle;
        } else if (pacman.direction.y === -1) { // Up
            startAngle = Math.PI / 2 + pacman.mouthAngle;
            endAngle = 3 * Math.PI / 2 - pacman.mouthAngle;
        } else if (pacman.direction.y === 1) { // Down
            startAngle = 3 * Math.PI / 2 + pacman.mouthAngle;
            endAngle = Math.PI / 2 - pacman.mouthAngle;
        }
        
        this.ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        this.ctx.lineTo(centerX, centerY);
        this.ctx.fill();
    }

    // Draw ghosts
    drawGhosts(ghosts) {
        ghosts.forEach(ghost => {
            const centerX = ghost.pixelX + CONFIG.CELL_SIZE / 2;
            const centerY = ghost.pixelY + CONFIG.CELL_SIZE / 2;
            const radius = CONFIG.CELL_SIZE / 2 - 2;
            
            // Choose color based on ghost mode
            let ghostColor = ghost.color;
            if (ghost.mode === 'frightened') {
                ghostColor = CONFIG.COLORS.GHOST_FRIGHTENED;
            }
            
            this.ctx.fillStyle = ghostColor;
            this.ctx.beginPath();
            
            // Draw ghost body (circle with bottom cut off)
            this.ctx.arc(centerX, centerY, radius, 0, Math.PI, false);
            this.ctx.lineTo(centerX + radius, centerY + radius);
            this.ctx.lineTo(centerX - radius, centerY + radius);
            this.ctx.closePath();
            this.ctx.fill();
            
            // Draw ghost eyes
            this.ctx.fillStyle = '#ffffff';
            this.ctx.beginPath();
            this.ctx.arc(centerX - 4, centerY - 2, 2, 0, 2 * Math.PI);
            this.ctx.arc(centerX + 4, centerY - 2, 2, 0, 2 * Math.PI);
            this.ctx.fill();
            
            // Draw ghost pupils
            this.ctx.fillStyle = '#000000';
            this.ctx.beginPath();
            this.ctx.arc(centerX - 4, centerY - 2, 1, 0, 2 * Math.PI);
            this.ctx.arc(centerX + 4, centerY - 2, 1, 0, 2 * Math.PI);
            this.ctx.fill();
        });
    }

    // Draw the complete game scene
    draw(walls, dots, powerPellets, ghosts, pacman, powerMode) {
        this.clear();
        this.drawWalls(walls);
        this.drawDots(dots);
        this.drawPowerPellets(powerPellets);
        this.drawGhosts(ghosts);
        this.drawPacman(pacman, powerMode);
    }
} 