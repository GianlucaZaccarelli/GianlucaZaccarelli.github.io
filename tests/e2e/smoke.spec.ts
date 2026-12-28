import { test, expect } from '@playwright/test';

test.describe('ZakkaSite smoke', () => {
  test('homepage loads with expected sections', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Gianluca Zaccarelli/);

    for (const id of ['about', 'experience', 'education', 'skills', 'projects', 'zakstack', 'personal', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  });

  test('menu numbers match the section titles', async ({ page }) => {
    await page.goto('/');
    const menu = await page.locator('.mobile-menu-link').evaluateAll((links) =>
      links.map((l) => [l.getAttribute('href')?.slice(1), l.querySelector('.mobile-menu-num')?.textContent]),
    );
    const titles = await page.locator('main section[id]').evaluateAll((sections) =>
      sections.map((s) => [s.id, s.querySelector('.section-num')?.textContent]),
    );
    expect(menu).toEqual(titles);
  });

  test('mobile menu never hides its first entry behind the bar', async ({ page }) => {
    for (const height of [844, 664, 480]) {
      await page.setViewportSize({ width: 390, height });
      await page.goto('/');
      await page.keyboard.press('Shift'); // salta l'intro
      const toggle = page.locator('#menu-toggle');
      const firstEntryIsClear = async () => {
        const bar = await page.locator('.site-header > nav').boundingBox();
        const first = await page.locator('.mobile-menu-link').first().boundingBox();
        expect(first!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height);
      };
      await toggle.click();
      await firstEntryIsClear();
      // sceso in fondo e chiuso, il menu si riapre dall'inizio
      await page.locator('#mobile-menu').evaluate((menu) => menu.scrollTo(0, menu.scrollHeight));
      await toggle.click();
      await toggle.click();
      await firstEntryIsClear();
    }
  });

  test('page does not scroll behind the open mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.keyboard.press('Shift'); // salta l'intro
    await page.locator('#menu-toggle').click();
    await page.mouse.move(195, 700);
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('skip link is focusable and points to #main', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.locator('a.skip-to-content');
    await expect(skip).toBeFocused();
    await expect(skip).toHaveAttribute('href', '#main');
  });

  test('dark mode toggle updates html class', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    const initialDark = await html.evaluate((el) => el.classList.contains('dark'));

    await page.locator('#theme-toggle').click();
    const toggledDark = await html.evaluate((el) => el.classList.contains('dark'));
    expect(toggledDark).not.toBe(initialDark);
  });

  test('en route renders localized headings with content fallback', async ({ page }) => {
    await page.goto('/en/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#about .section-title')).toContainText('Who I am');
    await expect(page.locator('#experience .section-title')).toContainText('Career path');
    await expect(page.locator('#education .section-title')).toContainText('My education');
    await expect(page.locator('#skills .section-title')).toContainText('Tech stack');
    await expect(page.locator('#projects .section-title')).toContainText('Selected work');
    await expect(page.locator('#zakstack .section-title')).toContainText('Ready foundations');
    await expect(page.locator('#contact .section-title')).toContainText('Say hello');

    const aboutParagraphs = page.locator('#about p');
    await expect(aboutParagraphs.first()).toBeVisible();
  });
});
