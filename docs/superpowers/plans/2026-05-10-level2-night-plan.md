# Level 2 Night Theme Implementation Plan

> **For agentic workers:** Use executing-plans to implement task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a night-themed Level 2 to the Mini Super Mario game in `index.html`.

**Architecture:** Refactor hardcoded level data into a `levels` array, add night visual theme, keep all existing game logic unchanged.

**Tech Stack:** Vanilla HTML5 Canvas, Web Audio API (no changes)

---

### Task 1: Add levels data structure

**File:** Modify: `index.html`

- [ ] **Step 1: Find the hardcoded platform/enemy/coin definitions and wrap them in a `levels` array**

Find around line 380 where `const platforms = [...]` is defined, and refactor to:

```javascript
const levels = [
    {
        // Level 1 - Day (existing data)
        name: 'day',
        skyGradient: ['#5c94fc', '#87CEEB', '#b8d4f0'],
        groundColor: '#8B4513',
        grassColor: '#4CAF50',
        platformColor: '#8B4513',
        hillColor: '#4a7c3f',
        bushColor: '#3a7c2f',
        cloudOpacity: 0.8,
        platforms: [
            { x: 300, y: 350, w: 120, h: 20 },
            // ... rest of existing platforms
        ],
        enemies: [400, 900, 1300, 1800, 2200, 2700, 3100, 3600],
        coins: [
            { x: 350, y: 320 }, { x: 380, y: 320 },
            // ... rest of existing coin positions
        ]
    },
    {
        // Level 2 - Night (new)
        name: 'night',
        skyGradient: ['#0a0a1a', '#1a1a3e'],
        groundColor: '#4a3728',
        grassColor: '#2e4a2e',
        platformColor: '#555',
        hillColor: '#0d1a0d',
        bushColor: '#0f200f',
        cloudOpacity: 0.5,
        platforms: [
            { x: 250, y: 330, w: 100, h: 20 },
            { x: 480, y: 260, w: 110, h: 20 },
            { x: 720, y: 310, w: 90, h: 20 },
            { x: 980, y: 240, w: 120, h: 20 },
            { x: 1250, y: 300, w: 100, h: 20 },
            { x: 1520, y: 350, w: 130, h: 20 },
            { x: 1850, y: 280, w: 110, h: 20 },
            { x: 2150, y: 320, w: 90, h: 20 },
            { x: 2450, y: 250, w: 120, h: 20 },
            { x: 2750, y: 340, w: 100, h: 20 },
            { x: 3050, y: 290, w: 130, h: 20 },
            { x: 3350, y: 360, w: 110, h: 20 },
        ],
        enemies: [350, 800, 1150, 1600, 2000, 2400, 2850, 3300],
        coins: [
            { x: 280, y: 300 }, { x: 310, y: 300 },
            { x: 510, y: 230 }, { x: 540, y: 230 },
            { x: 750, y: 280 },
            { x: 1020, y: 210 }, { x: 1050, y: 210 },
            { x: 1280, y: 270 },
            { x: 1880, y: 250 },
            { x: 2480, y: 220 },
            { x: 2780, y: 310 },
            { x: 3080, y: 260 },
            { x: 3380, y: 330 },
        ]
    }
];

let currentLevel = 0;
```

**Important:** Keep the existing `platforms`, `enemies`, `coins` arrays in place initially to preserve all enemy/coin class logic. You will remove them after creating the new structure.

- [ ] **Step 2: Add level state variables**

Add after line ~229:
```javascript
let currentLevel = 0;
```

---

### Task 2: Refactor drawing functions for multi-level support

**File:** Modify: `index.html`

- [ ] **Step 1: Update `drawBackground()` to use night sky gradient and stars**

Find the `drawBackground()` function (around line 625) and replace it with:

```javascript
function drawBackground() {
    const level = levels[currentLevel];

    // Sky gradient
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    if (currentLevel === 1) {
        // Night: dark navy to purple
        grad.addColorStop(0, '#0a0a1a');
        grad.addColorStop(0.7, '#1a1a3e');
        grad.addColorStop(1, '#2a2a4e');
    } else {
        grad.addColorStop(0, level.skyGradient[0]);
        grad.addColorStop(0.7, level.skyGradient[1] || level.skyGradient[0]);
        grad.addColorStop(1, level.skyGradient[2] || level.skyGradient[0]);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Night mode: stars
    if (currentLevel === 1) {
        const starPositions = [
            {x: 50, y: 30}, {x: 150, y: 60}, {x: 280, y: 25}, {x: 400, y: 55},
            {x: 520, y: 35}, {x: 650, y: 70}, {x: 750, y: 40}, {x: 100, y: 90},
            {x: 350, y: 85}, {x: 600, y: 95}, {x: 720, y: 20}, {x: 200, y: 45}
        ];
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        for (let s of starPositions) {
            const sx = (s.x - camera.x * 0.1 + W) % W;
            ctx.fillRect(sx, s.y, 2, 2);
        }

        // Moon
        ctx.fillStyle = '#fffae6';
        ctx.beginPath();
        ctx.arc(720, 80, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0a0a1a';
        ctx.beginPath();
        ctx.arc(710, 75, 25, 0, Math.PI * 2);
        ctx.fill();
    }

    // Clouds (dimmer at night)
    for (let c of clouds) {
        const sx = c.x - camera.x * 0.3;
        if (sx + c.w < -50 || sx > W + 50) continue;
        ctx.fillStyle = `rgba(255, 255, 255, ${level.cloudOpacity})`;
        ctx.beginPath();
        ctx.ellipse(sx + c.w * 0.3, c.y + c.h * 0.4, c.w * 0.3, c.h * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        // ... rest of cloud ellipses
    }

    // Hills (darker at night)
    for (let h of hills) {
        const sx = h.x - camera.x * 0.5;
        if (sx + h.w < -50 || sx > W + 50) continue;

        ctx.fillStyle = currentLevel === 1 ? '#0d1a0d' : level.hillColor || '#4a7c3f';
        ctx.beginPath();
        ctx.ellipse(sx + h.w / 2, GROUND_Y, h.w / 2, h.h, 0, Math.PI, 0);
        ctx.fill();

        if (currentLevel !== 1) {
            ctx.fillStyle = currentLevel === 1 ? '#1a2f1a' : '#5a9c4f';
            ctx.beginPath();
            ctx.ellipse(sx + h.w / 2, GROUND_Y, h.w / 2 - 10, h.h - 8, 0, Math.PI, 0);
            ctx.fill();
        }
    }
}
```

- [ ] **Step 2: Update `drawGround()` to use night colors**

Find `drawGround()` (around line 662) and update ground fill color:
```javascript
function drawGround() {
    const level = levels[currentLevel];
    ctx.fillStyle = currentLevel === 1 ? '#4a3728' : level.groundColor;
    // ... rest unchanged but reference level.grassColor for grass
}
```

- [ ] **Step 3: Update `drawPlatforms()` to use stone color at night**

Find `drawPlatforms()` (around line 701) and update:
```javascript
function drawPlatforms() {
    const level = levels[currentLevel];
    for (let p of platforms) {
        // ...
        ctx.fillStyle = currentLevel === 1 ? '#555' : level.platformColor;
        // Use dark grass at night: currentLevel === 1 ? '#3a5a3a' : level.grassColor
    }
}
```

---

### Task 3: Add level cycling on restart

**File:** Modify: `index.html`

- [ ] **Step 1: Update `restart()` function to cycle levels**

Find the `restart()` function (around line 613) and update:
```javascript
function restart() {
    currentLevel = (currentLevel + 1) % levels.length; // cycles between day/night

    gameState = 'playing';
    score = 0;
    player.reset();

    enemies.forEach((e, i) => {
        e.alive = true;
        e.deathTimer = 0;
        // Reposition enemy based on current level
        const levelData = levels[currentLevel];
        if (levelData.enemies[i]) {
            e.x = levelData.enemies[i];
            e.y = GROUND_Y - 28;
        }
    });

    coins.forEach((c, i) => {
        c.collected = false;
        const levelData = levels[currentLevel];
        if (levelData.coins[i]) {
            c.x = levelData.coins[i].x;
            c.y = levelData.coins[i].y;
        }
    });

    platforms.length = 0;
    platforms.push(...levels[currentLevel].platforms.map(p => ({...p, color: '#8B4513'})));

    camera.x = 0;

    if (!AudioManager.isMuted) {
        AudioManager.startBGM();
    }
}
```

- [ ] **Step 2: Update HUD to show level name**

Find `drawHUD()` (around line 723) and add:
```javascript
function drawHUD() {
    // ... existing score/coins display

    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(W - 100, 10, 90, 25);

    const levelName = currentLevel === 1 ? 'NIGHT' : 'DAY';
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px "Courier New"';
    ctx.textAlign = 'right';
    ctx.fillText(levelName, W - 15, 25);
}
```

---

### Task 4: Test and verify

- [ ] **Step 1: Open `index.html` in browser**
- [ ] **Step 2: Play through Level 1 (day theme)**
- [ ] **Step 3: Press R to restart → should transition to night level with:**
    - Dark navy sky
    - Visible stars and moon
    - Stone-colored platforms (gray instead of brown)
    - Enemies in new positions
    - Coins in new positions
- [ ] **Step 4: Press R again → cycles back to day**