[![CI](https://github.com/smerck/game/actions/workflows/ci.yml/badge.svg)](https://github.com/smerck/game/actions/workflows/ci.yml)

---

> **Note:** This application was created thoughtfully with Claude at the guidance of @smerck.

---

# Pac-Man Game

A simple Pac-Man game built with HTML5 Canvas and JavaScript that you can play in your web browser!

## How to Play

1. Open `index.html` in your web browser
2. Use the **arrow keys** to control Pac-Man:
   - ↑ Up Arrow: Move up
   - ↓ Down Arrow: Move down
   - ← Left Arrow: Move left
   - → Right Arrow: Move right
3. Collect all the yellow dots to win the game
4. Avoid hitting the blue walls
5. Try to get the highest score possible!

## Features

- **Smooth Movement**: Pac-Man moves smoothly around the maze
- **Animated Character**: Pac-Man's mouth opens and closes as he moves
- **Score Tracking**: Your score increases by 10 points for each dot collected
- **Collision Detection**: Walls block your movement
- **Win Condition**: Collect all dots to win and restart the game
- **Responsive Controls**: Arrow keys respond immediately to your input

## Game Mechanics

- **Grid-based Movement**: The game uses a 20x20 grid system
- **Direction Buffering**: You can press the next direction before reaching a turn
- **Wall Collision**: Pac-Man cannot move through walls
- **Dot Collection**: Dots disappear when Pac-Man moves over them

## Technical Details

- Built with vanilla JavaScript (no frameworks)
- Uses HTML5 Canvas for rendering
- Responsive design that works on different screen sizes
- Simple and clean code structure

## Files

- `index.html` - Main HTML file with game canvas and styling
- `game.js` - Game logic and mechanics
- `README.md` - This file with instructions

## Getting Started

run `make` to start the application in your web browser.

Enjoy your Pac-Man adventure! 🟡👻 