import { CONFIG, GAME_MAP, POWER_PELLET_POSITIONS, GHOST_TYPES, GHOST_HOUSE } from './config.js';
import { AudioManager } from './audio.js';
import { Pacman, Ghost } from './entities.js';
import { Renderer } from './renderer.js';

// Game state
let renderer;
let audioManager;
let pacman;
let dots = [];
let powerPellets = [];
let walls = [];
let ghosts = [];
let score = 0;
let gameRunning = true;
let powerMode = false;
let powerModeTimer = 0;
let gameOver = false;
let ghostReleaseTimers = [null, null, null, null];

// Initialize game
function init() {
    const canvas = document.getElementById('gameCanvas');
    renderer = new Renderer(canvas);
    audioManager = new AudioManager();
    
    // Initialize game objects from map
    initializeGameObjects();
    
    // Set up keyboard controls
    document.addEventListener('keydown', handleKeyPress);
    
    // Start game loop
    gameLoop();
}

// Initialize dots, power pellets, walls, and ghosts from game map
function initializeGameObjects() {
    // Initialize dots, power pellets, and walls from game map
    for (let y = 0; y < GAME_MAP.length; y++) {
        for (let x = 0; x < GAME_MAP[y].length; x++) {
            if (GAME_MAP[y][x] === 2) {
                dots.push({ x: x, y: y });
            } else if (GAME_MAP[y][x] === 1) {
                walls.push({ x: x, y: y });
            }
        }
    }
    

    
    // Add power pellets to corners
    powerPellets = POWER_PELLET_POSITIONS.map(pos => ({ x: pos.x, y: pos.y }));
    
    // Initialize Pac-Man
    pacman = new Pacman(10, 3);
    
    // Initialize ghosts
    ghosts = GHOST_TYPES.map(ghostType => new Ghost(ghostType.name, ghostType.color, ghostType.x, ghostType.y));
}

// Handle keyboard input
function handleKeyPress(event) {
    switch(event.key) {
        case 'ArrowUp':
            pacman.nextDirection = { x: 0, y: -1 };
            break;
        case 'ArrowDown':
            pacman.nextDirection = { x: 0, y: 1 };
            break;
        case 'ArrowLeft':
            pacman.nextDirection = { x: -1, y: 0 };
            break;
        case 'ArrowRight':
            pacman.nextDirection = { x: 1, y: 0 };
            break;
    }
}

// Check if position is in ghost house
function isInGhostHouse(x, y) {
    return (x >= GHOST_HOUSE.x && x <= GHOST_HOUSE.x2 && 
            y >= GHOST_HOUSE.y && y <= GHOST_HOUSE.y2);
}

// Update game state
function update() {
    if (!gameRunning) return;
    
    // Update Pac-Man
    pacman.update(walls, isInGhostHouse);
    
    // Check for dot collection
    const dotIndex = dots.findIndex(dot => dot.x === pacman.x && dot.y === pacman.y);
    if (dotIndex !== -1) {
        dots.splice(dotIndex, 1);
        score += 10;
        updateScore();
        
        // Play dot eating sound
        audioManager.playSound('dotSound');
        
        // Check for win condition
        if (dots.length === 0 && powerPellets.length === 0) {
            gameRunning = false;
            setTimeout(() => {
                alert('Congratulations! You won! Score: ' + score);
                resetGame();
            }, 100);
        }
    }
    
    // Check for power pellet collection
    const powerPelletIndex = powerPellets.findIndex(pellet => pellet.x === pacman.x && pellet.y === pacman.y);
    if (powerPelletIndex !== -1) {
        powerPellets.splice(powerPelletIndex, 1);
        score += 50;
        powerMode = true;
        powerModeTimer = Date.now();
        updateScore();
        
        // Play power music
        audioManager.playPowerMusic();
        
        // Check for win condition
        if (dots.length === 0 && powerPellets.length === 0) {
            gameRunning = false;
            setTimeout(() => {
                alert('Congratulations! You won! Score: ' + score);
                resetGame();
            }, 100);
        }
    }
    
    // Check if power mode should end
    if (powerMode && Date.now() - powerModeTimer > CONFIG.POWER_MODE_DURATION) {
        powerMode = false;
        // Reset all ghosts to chase mode
        ghosts.forEach(ghost => {
            ghost.mode = 'chase';
            ghost.frightenedTimer = 0;
        });
    }
    
    // Update ghosts
    updateGhosts();
    
    // Check for ghost collisions
    checkGhostCollisions();
    
    // Update ghost timer display
    updateGhostTimer();
}

// Update ghost movement and AI
function updateGhosts() {
    ghosts.forEach((ghost, i) => {
        ghost.update(walls, pacman, powerMode, ghostReleaseTimers, i);
        
        // Update the ghost release timers array based on ghost release timers
        if (ghost.releaseTimer !== null && ghostReleaseTimers[i] === null) {
            ghostReleaseTimers[i] = ghost.releaseTimer;
        }
    });
}

// Check for collisions between Pac-Man and ghosts
function checkGhostCollisions() {
    ghosts.forEach((ghost, i) => {
        if (ghost.x === pacman.x && ghost.y === pacman.y) {
            if (powerMode) {
                // Pac-Man eats the ghost
                ghost.respawn();
                
                // Force the ghost to immediately choose a direction
                setTimeout(() => {
                    ghost.chooseDirection(walls, pacman);
                }, 10);
                
                score += 200;
                updateScore();
                
                // Play ghost eaten sound
                audioManager.playSound('ghostEatenSound');
            } else {
                // Ghost eats Pac-Man
                audioManager.playSound('deathSound');
                
                gameOver = true;
                gameRunning = false;
                setTimeout(() => {
                    alert('Game Over! Score: ' + score);
                    resetGame();
                }, 100);
            }
        }
    });
}

// Update score display
function updateScore() {
    document.getElementById('score').textContent = 'Score: ' + score;
}

// Update ghost timer display
function updateGhostTimer() {
    const now = Date.now();
    let nextGhostTime = null;
    
    // Find the next ghost that will be released
    for (let i = 0; i < ghostReleaseTimers.length; i++) {
        if (ghostReleaseTimers[i] === null && i > 0 && ghostReleaseTimers[i-1] !== null) {
            const releaseTime = ghostReleaseTimers[i-1] + CONFIG.GHOST_RELEASE_INTERVAL;
            if (releaseTime > now) {
                nextGhostTime = releaseTime;
                break;
            }
        }
    }
    
    if (nextGhostTime) {
        const timeLeft = Math.ceil((nextGhostTime - now) / 1000);
        document.getElementById('ghostTimer').textContent = `Next Ghost: ${timeLeft}s`;
    } else {
        document.getElementById('ghostTimer').textContent = 'Next Ghost: --';
    }
}

// Reset game
function resetGame() {
    dots = [];
    powerPellets = [];
    walls = [];
    ghosts = [];
    score = 0;
    gameRunning = true;
    gameOver = false;
    powerMode = false;
    powerModeTimer = 0;
    ghostReleaseTimers = [null, null, null, null];
    
    // Reinitialize game objects
    initializeGameObjects();
    
    updateScore();
}

// Game loop
function gameLoop() {
    update();
    renderer.draw(walls, dots, powerPellets, ghosts, pacman, powerMode);
    requestAnimationFrame(gameLoop);
}

// Start the game when page loads
window.addEventListener('load', () => {
    try {
        init();
    } catch (error) {
        console.error('Error initializing game:', error);
        alert('Error loading game: ' + error.message);
    }
}); 