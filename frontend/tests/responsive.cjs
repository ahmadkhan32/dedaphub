// Use the local production build and the bundled catalogue. No forms are submitted.
// Run npx playwright install chromium firefox webkit once. With npm start running, use npm run test:browsers.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const playwright = require('playwright');
const base = process.env.PORTAL_TEST_URL || 'http://127.0.0.1:3000';

for (const engine of ['chromium', 'firefox', 'webkit']) {
  test(engine + ' responsive navigation, tables and forms', async (t) => {
    const browser = await playwright[engine].launch({
      executablePath: process.env[engine.toUpperCase() + '_EXECUTABLE_PATH'],
    });
    t.after(() => browser.close());
    const page = await browser.newPage({
      viewport: { width: 320, height: 640 },
      hasTouch: true,
      isMobile: engine !== 'firefox',
      reducedMotion: 'reduce',
    });
    const locator = (selector) => page.locator(selector);
    const resize = (width, height = 800) => page.setViewportSize({ width, height });
    const check = async () => {
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => {
        const areas =
          'html, .header-row, .nav, .wordmark span, .control-row, .finder label, .student-form, .reference-table, .tuition-finder, .bottom-grid';
        return [...document.querySelectorAll(areas)]
          .filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 2)
          .map((el) => el.className || el.tagName);
      });
      assert.deepEqual(overflow, [], page.url() + ' at ' + page.viewportSize().width + 'px');
    };
    await page.goto(base + '/');
    for (const width of [280, 320, 375, 390, 640, 768, 1024, 1181, 1301, 1440, 1920]) {
      await resize(width);
      await check();
      const separated = await page.evaluate(() => {
        const rect = (s) => document.querySelector(s).getBoundingClientRect();
        const mark = rect('.site-header .wordmark'),
          nav = rect('.nav'),
          action = rect('.header-row .btn-primary');
        if (nav.width) return mark.right < nav.left && rect('.nav-item:last-child').right < action.left;
        return mark.right < action.left && action.right <= rect('.menu-button').left;
      });
      assert.ok(separated, 'Header at ' + width + 'px');
    }
    await resize(320, 640);
    const height = await locator('.cinema').evaluate((el) => el.offsetHeight);
    await locator('[aria-label="Next slide"]').tap();
    await locator('.bullets button:nth-child(2)[aria-current="true"]').waitFor();
    assert.equal(await locator('.cinema').evaluate((el) => el.offsetHeight), height);

    await resize(667, 320);
    await page.evaluate(() => window.scrollTo(0, 0));
    await locator('.menu-button').tap();
    await locator('[aria-label="Admissions menu"]').tap();
    await locator('.nav-menu a[href="/student-registration"]').tap();
    await page.waitForURL('**/student-registration');
    await resize(375, 667);
    await locator('.country-toggle').tap();
    await locator('.country-list input').fill('United Kingdom');
    await locator('.country-list li').first().tap();
    await locator('.phone-field b').filter({ hasText: '+44' }).waitFor();
    await check();
    for (const route of ['/intakes', '/admission-requirements', '/visa-guidance']) {
      await page.goto(base + route);
      const label = locator('.reference-table .column-label').first();
      assert.ok(await label.isVisible());
      await check();
      await resize(1280);
      assert.ok(!(await label.isVisible()));
      await check();
      await resize(320);
    }
    await page.goto(base + '/universities/university-of-nottingham-malaysia');
    await locator('[name=preferred_university_name]').waitFor();
    await check();
  });
}
