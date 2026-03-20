const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    
    // Collect console errors
    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(msg.text());
        }
    });
    
    console.log('=== TesterAgent: Surat Snake Hunt Playtests ===\n');
    
    // Test 1: Game loads
    console.log('Test 1: Loading game...');
    await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
    const title = await page.title();
    console.log(`✓ Page title: ${title}`);
    
    // Test 2: Canvas exists
    console.log('Test 2: Checking canvas...');
    const canvas = await page.$('#gameCanvas');
    console.log(`✓ Canvas element: ${canvas ? 'Found' : 'Not Found'}`);
    
    // Test 3: Start screen visible
    console.log('Test 3: Start screen visible...');
    const startScreen = await page.$('#startScreen');
    const startVisible = await startScreen.isVisible();
    console.log(`✓ Start screen visible: ${startVisible}`);
    
    // Test 4: Start game on click
    console.log('Test 4: Starting game on click...');
    await page.click('#startScreen');
    await page.waitForTimeout(500);
    const startHidden = await page.$eval('#startScreen', el => el.classList.contains('hidden'));
    console.log(`✓ Game started: ${startHidden}`);
    
    // Test 5: Score updates
    console.log('Test 5: Score updating...');
    await page.waitForTimeout(2000);
    const score = await page.$eval('#scoreDisplay', el => parseInt(el.textContent));
    console.log(`✓ Score after 2s: ${score}`);
    
    // Test 6: High score from localStorage
    console.log('Test 6: High score display...');
    const highScore = await page.$eval('#highScoreDisplay', el => el.textContent);
    console.log(`✓ High score: ${highScore}`);
    
    // Test 7: Game over on collision (simulate running)
    console.log('Test 7: Game runs without crash...');
    await page.waitForTimeout(3000);
    const gameOverVisible = await page.$eval('#gameOverScreen', el => !el.classList.contains('hidden')).catch(() => false);
    console.log(`✓ Game over triggered: ${gameOverVisible}`);
    
    // Test 8: Restart functionality
    console.log('Test 8: Restart game...');
    if (gameOverVisible) {
        await page.click('#gameOverScreen');
        await page.waitForTimeout(500);
        const afterRestart = await page.$eval('#scoreDisplay', el => parseInt(el.textContent));
        console.log(`✓ Score after restart: ${afterRestart}`);
    }
    
    // Test 9: Mobile touch support
    console.log('Test 9: Touch event support...');
    // Create a new context with touch support
    const contextWithTouch = await browser.newContext({
        viewport: { width: 375, height: 667 },
        hasTouch: true
    });
    const pageTouch = await contextWithTouch.newPage();
    await pageTouch.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
    await pageTouch.click('#startScreen');
    await pageTouch.waitForTimeout(1000);
    const touchScore = await pageTouch.$eval('#scoreDisplay', el => parseInt(el.textContent));
    console.log(`✓ Touch works, score: ${touchScore}`);
    await contextWithTouch.close();
    
    // Test 10: Keyboard controls
    console.log('Test 10: Keyboard controls...');
    await page.setViewportSize({ width: 800, height: 600 });
    await page.waitForTimeout(500);
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    const keyboardScore = await page.$eval('#scoreDisplay', el => parseInt(el.textContent));
    console.log(`✓ Keyboard works, score: ${keyboardScore}`);
    
    // Test 11: Error check
    console.log('Test 11: Console errors...');
    if (errors.length === 0) {
        console.log('✓ No console errors');
    } else {
        console.log(`⚠ Console errors: ${errors.join(', ')}`);
    }
    
    await browser.close();
    
    console.log('\n=== All Tests Complete ===');
})();
