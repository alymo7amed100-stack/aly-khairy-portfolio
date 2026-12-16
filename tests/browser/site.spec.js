import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
for (const width of [320, 390, 768, 1440]) {
  test('layout, Arabic font and accessibility at ' + width + 'px', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: 960 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('h1')).toContainText('أنا علي خيري.');
    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      font: document.fonts.check('16px "Cairo Variable"', 'علي خيري'),
      missing: document.body.innerText.includes('�'),
      links: [...document.querySelectorAll('a,button')]
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
        })
        .map((e) => e.textContent),
    }));
    expect(layout).toEqual({ overflow: false, font: true, missing: false, links: [] });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
    expect(errors).toEqual([]);
    fs.mkdirSync('artifacts', { recursive: true });
    await page.screenshot({ path: 'artifacts/portfolio-' + width + '.png', fullPage: true });
  });
}
test('mobile menu closes on selection, Escape and outside click', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const button = page.getByRole('button', { name: /القائمة/ });
  const nav = page.getByRole('navigation');
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await nav.getByRole('link', { name: 'الأدوات والخدمات' }).click();
  await expect(page).toHaveURL(/#products$/);
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await button.click();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await button.click();
  await page.locator('h1').click({ force: true });
  await expect(button).toHaveAttribute('aria-expanded', 'false');
});
test('keyboard skip link and product links are navigable without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'انتقل للمحتوى' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await expect(page.locator('.card-link').first()).toHaveAttribute('href', /https:\/\//);
  await context.close();
});
