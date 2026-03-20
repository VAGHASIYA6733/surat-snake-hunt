# Surat Snake Hunt 🐍

A mobile-first endless runner where you control a snake dodging through busy Surat streets!

## 🎮 Gameplay

- **Objective**: Survive as long as possible while dodging traffic obstacles
- **Controls**: 
  - **Touch/Click**: Tap anywhere to jump
  - **Keyboard**: Spacebar or Arrow Up to jump
- **Collectibles**: Chai cups worth +50 points
- **Score**: Increases with distance traveled

## 🇨🇮 Gujarat Theme

The game features authentic Surat street elements:
- 🐄 **Cows** - Sacred cows wandering the streets
- 🛺 **Auto-Rickshaws** - Yellow city autos
- ☕ **Chai Stalls** - Traditional tea stalls
- 🚲 **Bicycles** - City cyclists

## 🚀 Quick Start

### Play Online
Open `index.html` in any modern browser, or serve it locally:

```bash
# Using Python
python3 -m http.server 8080
# Then open http://localhost:8080

# Using Node.js
npx serve .
```

## 📱 Mobile Support

The game is optimized for mobile:
- Touch controls
- Responsive canvas scaling
- Works offline once loaded

## 🛠️ Development

### Tech Stack
- Pure JavaScript (no frameworks)
- HTML5 Canvas for rendering
- Web Audio API for sounds
- localStorage for high scores

### Running Tests
```bash
npm install playwright
node test-game.js
```

## 📤 Push to GitHub

Since the game is complete but GitHub push permissions are limited, you can manually push:

```bash
# On your local machine with push permissions:
git remote add origin https://github.com/YOUR_USERNAME/surat-snake-hunt.git
git push -u origin main

# Or use GitHub CLI:
gh repo create surat-snake-hunt --public
git push -u origin main
```

## 📤 Deploying to itch.io

### Option 1: Upload HTML File
1. Create an account at [itch.io](https://itch.io)
2. Click "Create New Project"
3. Set "Kind of project" to "HTML"
4. Upload `index.html` (and any additional files)
5. Check "This file will be played in the browser"
6. Publish!

### Option 2: Using butler CLI
```bash
# Install butler
curl -sL https://git.io/butler | sh

# Initialize (if new project)
butler init

# Push to itch.io
butler push . your-username/surat-snake-hunt:html
```

### Option 3: GitHub Pages + itch.io
1. Enable GitHub Pages in repository settings
2. Push to GitHub: `git push origin main`
3. In itch.io, add your GitHub Pages URL as "This game has an external download page"

## 🎵 Sound Design

All sounds are generated using Web Audio API:
- Jump: Ascending oscillator
- Crash: Descending sawtooth wave
- Chai collect: Pleasant chime (3-note arpeggio)

## 💾 High Score

Your high score is saved automatically to your browser's localStorage.

## 📄 License

MIT License - Feel free to use and modify!

---

<p align="center">
  Made with ❤️ in Gujarat
</p>
