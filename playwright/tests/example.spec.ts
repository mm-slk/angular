import { test, expect } from '@playwright/test';
import { addCoverageReport } from 'monocart-reporter';

test.beforeEach(async ({page, browserName}) => {
  if(browserName === 'chromium') {
    await page.coverage.startJSCoverage();
    await page.coverage.startCSSCoverage();
  }
});

test.afterEach(async ({page, browserName}) => {
  if(browserName === 'chromium') {
    const [jsCoverage, cssCoverage] = await Promise.all([page.coverage.stopJSCoverage(), page.coverage.stopCSSCoverage()]);
    const coverage = [...jsCoverage, ...cssCoverage];
    await addCoverageReport(coverage, test.info());
  }
});

test('button1', async ({ page }) => {
  await page.goto('http://localhost:4200');

  await page.locator('#button1').click();
});

test('button2', async ({ page }) => {
  await page.goto('http://localhost:4200');

  await page.locator('#button2').click();
});
