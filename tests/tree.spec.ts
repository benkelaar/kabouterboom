import { expect, test } from '@playwright/test';

test('the built page renders the original SVG trunk without page errors', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  const response = await page.goto('/');
  expect(response?.ok()).toBe(true);

  const trunk = page.locator('svg > path');
  await expect(trunk).toHaveCount(1);
  await expect(trunk).toBeVisible();
  await expect(trunk).toHaveAttribute('d', 'M 100 350 q -2 -25 5 -50 q 7 -25 5 -50 q -2 -25 5 -50 q -2 25 5 50 q 7 25 5 50 q -2 25 5 50 Z');
  await expect(trunk).toHaveAttribute('fill', 'black');
  expect(pageErrors).toEqual([]);
});
