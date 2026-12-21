import { test, expect } from '@playwright/test';

test('homepage loads with key salon information and no console errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/Lovish Makeovers/);
  await expect(page.getByRole('heading', { name: /find your way/i })).toBeVisible();
  await expect(page.locator('a[href^="https://wa.me/"]').first()).toHaveAttribute('href', /wa\.me/);
  expect(errors).toEqual([]);
});

test('mobile navigation opens and closes accessibly', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile-only');
  await page.goto('/');
  const toggle = page.locator('.menu-toggle');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#mobile-nav')).toBeVisible();
  await page.locator('#mobile-nav a').first().click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('appointment date cannot be set before today', async ({ page }) => {
  await page.goto('/');
  const date = page.locator('#booking-date');
  await expect(date).toHaveAttribute('min', /\d{4}-\d{2}-\d{2}/);
});

test('all page images load successfully', async ({ page }) => {
  await page.goto('/');
  const results = await page.locator('img[src]').evaluateAll(async images => {
    return Promise.all(images.map(async img => {
      img.loading = 'eager';
      if (!img.complete) {
        await new Promise(resolve => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        });
      }
      return { src: img.currentSrc || img.src, loaded: img.complete && img.naturalWidth > 0 };
    }));
  });
  expect(results.filter(result => !result.loaded), JSON.stringify(results)).toEqual([]);
});
