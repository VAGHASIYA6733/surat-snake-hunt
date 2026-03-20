# Surat Snake Hunt - Game Design Document

## 1. Game Overview

**Game Title:** Surat Snake Hunt  
**Genre:** Mobile-first Endless Runner  
**Platform:** Web (Mobile-first, touch-enabled)  
**Theme:** Gujarat/Surat street setting with local elements

## 2. Core Gameplay

The player controls a snake navigating through busy Surat streets, dodging traffic and obstacles while collecting points.

### Controls
- **Touch/Click:** Tap anywhere to jump
- **Keyboard:** Spacebar or Up Arrow to jump
- **Hold:** Hold for higher jump (variable jump height)

### Objective
- Survive as long as possible while dodging obstacles
- Collect chai cups for bonus points
- Score increases with distance traveled

## 3. Game Elements

### Player Character
- **Snake:** Green colored, simple pixel art style
- Moves in sinusoidal wave pattern while running
- Jumps with curved arc physics
- Size: ~40px width, ~20px height

### Obstacles (Procedural)
1. **Auto-Rickshaws (Yellow):** Medium speed, standard obstacle
2. **Cows (White/Brown):** Slow but unpredictable - may move side-to-side
3. **Chai Stalls (Brown/Orange):** Static obstacle, appear on sidewalk
4. **Bicycles (Blue):** Fast, smaller hitbox

### Collectibles
- **Chai Cup:** +50 points, yellow/orange colored

### Environment
- **Background:** Surat cityscape with Gujarat-style buildings
- **Ground:** Gray road with lane markings
- **Parallax:** Distant buildings scroll slower than foreground

## 4. Scoring System

- **Base Score:** 1 point per 10 pixels traveled
- **Chai Bonus:** +50 points per cup collected
- **High Score:** Stored in localStorage, persists between sessions

## 5. Difficulty Progression

- **Speed:** Starts at 5px/frame, increases by 0.5 every 500 points
- **Obstacle Density:** Increases over time
- **Obstacle Types:** Starts with only autos, adds cows at 200 points, chai stalls at 500 points

## 6. Visual Style

- **Art Style:** Pixel art with bright, vibrant Gujarat colors
- **Color Palette:**
  - Snake: #2ECC71 (Green)
  - Auto: #F1C40F (Yellow)
  - Cow: #ECF0F1 (White) / #8B4513 (Brown)
  - Chai: #D35400 (Orange)
  - Road: #34495E (Dark Gray)
  - Sky: #87CEEB (Light Blue)
- **Resolution:** 800x400 (scales to fit mobile)

## 7. Audio

- **Jump Sound:** Short "boing" (Web Audio oscillator)
- **Crash Sound:** Low thud/noise burst
- **Chai Collect:** Pleasant chime (ascending tones)
- **Background:** Optional subtle ambient (traffic sounds)

## 8. Game States

1. **Title Screen:** Game logo, "Tap to Start", High Score display
2. **Playing:** Active gameplay
3. **Game Over:** Score, High Score, "Tap to Restart"

## 9. Technical Implementation

- **Engine:** Plain JavaScript with HTML5 Canvas
- **Loop:** requestAnimationFrame at 60fps
- **Rendering:** Canvas 2D API
- **Audio:** Web Audio API (synthesized sounds, no external files)
- **Storage:** localStorage for high score
- **Responsive:** Scales to fit viewport while maintaining aspect ratio

## 10. Performance Targets

- Smooth 60fps on mobile devices
- < 3 second initial load
- No external dependencies (fully self-contained HTML)
