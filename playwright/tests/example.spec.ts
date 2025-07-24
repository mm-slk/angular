import { test, expect } from '@playwright/test';

test('button1', async ({ page }) => {
  await page.goto('http://localhost:4200');

  await page.locator('#button1').click();
});
