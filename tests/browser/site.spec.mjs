import { test, expect } from '@playwright/test';

test('homepage loads with key salon information and no console errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/Lovish Makeovers/);
  await expect(page.getByRole('heading', { name: /find your way/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /WhatsApp us/i })).toHaveAttribute('href', /wa\.me/);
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

test('all visible images load', async ({ page }) => {
  await page.goto('/');
  const images = page.locator('img[src]');
  for (let i = 0; i < await images.count(); i++) {
    const image = images.nth(i);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
  }
});
