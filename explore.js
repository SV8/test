const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });

  // Navigate to the local server
  await page.goto('http://localhost:8080', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000); // Let the game initialize

  // Take initial screenshot
  await page.screenshot({ path: 'screenshots/initial.png', fullPage: true });
  console.log("1. Page loaded - title:", await page.title());

  // Check page content
  const pageText = await page.textContent('body');
  console.log("Page contains 'MINI SUPER MARIO':", pageText.includes('MINI SUPER MARIO'));
  console.log("Page contains 'gameCanvas':", pageText.includes('gameCanvas'));

  // Simulate key presses to interact with the game
  // Press right arrow to move
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(500);
  await page.keyboard.up('ArrowRight');
  console.log("2. Simulated right arrow key press");

  // Press space to jump
  await page.keyboard.down('Space');
  await page.waitForTimeout(100);
  await page.keyboard.up('Space');
  console.log("3. Simulated space (jump)");

  // Take screenshot after interaction
  await page.screenshot({ path: 'screenshots/after-move.png', fullPage: true });
  console.log("4. Screenshot taken after movement");

  // Check canvas exists
  const canvas = await page.$('#gameCanvas');
  console.log("Canvas element found:", !!canvas);
  if (canvas) {
    const box = await canvas.boundingBox();
    console.log("Canvas dimensions:", box);
  }

  // Check for game state elements
  const scoreElement = await page.$('text=SCORE');
  console.log("Score element found:", !!scoreElement);

  await browser.close();
  console.log("5. Exploration complete");
})();
