import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

/**
 * WEEK 4 - BUG-001: Bug Tracker (SauceDemo) Playwright-trace-as-evidence
 * -------------------------------------------
 * Bonus: a Playwright test that proves the bug and produces a trace as evidence. 
 * Write a test that asserts the correct behavior, watch it fail against the real (broken) site, 
 * and attach the trace.zip it generates. That turns your manual bug into a reproducible, automated one.
 * 
 */


test('BUG-001: Name (Z to A) sort reorders products (problem_user)', async ({ page }) => {
  test.fail(); // Known bug (BUG-001): sort does not re-order for problem_user. Expected to fail until fixed.
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  await loginPage.goto();
  await loginPage.login('problem_user', 'secret_sauce');
  await inventoryPage.sortBy('za');
  await expect(inventoryPage.firstProductName).toHaveText('Test.allTheThings() T-Shirt (Red)');
});