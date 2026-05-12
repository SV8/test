# Mini Super Mario — Level 2 Night Theme

## Overview
Add a night-themed Level 2 to the existing single-level platformer game in `index.html`.

## Visual Changes for Night Mode

### Sky / Background
- Gradient top: `#0a0a1a` (deep navy)
- Gradient bottom: `#1a1a3e` (dark purple)
- Stars: Small white rectangles (`2x2px`) scattered randomly in upper 40% of sky
- Moon: Large pale yellow circle (`r=30`), positioned top-right corner

### Hills & Bushes
- Hills fill color changed to near-black `#0d1a0d`
- Hill highlight: `#1a2f1a`
- Bushes fill: `#0f200f`

### Platforms (brick → stone)
- Base fill: `#555` (stone gray)
- Border/stroke: `#333`
- Grass top: `#3a5a3a` (dark green)

### Ground
- Brick color: `#4a3728` (darker brown-night)
- Grass: `#2e4a2e`

## Level 2 Layout

Same dimensions as Level 1:
- `LEVEL_WIDTH`: 4000px
- Canvas: 800x500, Ground_Y: 450
- Tile size: 32

### Platforms (12 total):
| # | x    | y   | w   |
|---|------|-----|-----|
| 1 | 250  | 330 | 100 |
| 2 | 480  | 260 | 110 |
| 3 | 720  | 310 | 90  |
| 4 | 980  | 240 | 120 |
| 5 | 1250 | 300 | 100 |
| 6 | 1520 | 350 | 130 |
| 7 | 1850 | 280 | 110 |
| 8 | 2150 | 320 | 90  |
| 9 | 2450 | 250 | 120 |
|10 | 2750 | 340 | 100 |
|11 | 3050 | 290 | 130 |
|12 | 3350 | 360 | 110 |

### Enemies (8 total, positions):
- Enemy at x: 350, 800, 1150, 1600, 2000, 2400, 2850, 3300

### Coins (13 total, positions over platforms):
| # | x    | y   |
|---|------|-----|
| 1 | 280  | 300 |
| 2 | 310  | 300 |
| 3 | 510  | 230 |
| 4 | 540  | 230 |
| 5 | 750  | 280 |
| 6 | 1020 | 210 |
| 7 | 1050 | 210 |
| 8 | 1280 | 270 |
| 9 | 1880 | 250 |
|10 | 2480 | 220 |
|11 | 2780 | 310 |
|12 | 3080 | 260 |
|13 | 3380 | 330 |

## Implementation Notes
- Level data stored in a `levels` array: `levels[0]` = day, `levels[1]` = night
- On game restart (`R`), cycle through levels or show level select (future)
- For simplicity: keep same enemies/coins count per level
- Clouds remain white but dimmer (`opacity: 0.5`) for nighttime

## File Changes
Only modify `index.html` — no new files needed.