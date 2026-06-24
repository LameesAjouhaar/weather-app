import { test, expect } from '@playwright/test';

test.describe('Weather App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('should load the application', async ({ page }) => {
    await expect(
      page.getByTestId('app-container')
    ).toBeVisible();

    await expect(
      page.locator('text=Weather Forecast')
    ).toBeVisible();
  });

  test('should render weather content or an error state', async ({ page }) => {
    await page.waitForTimeout(5000);

    const weatherCard = page.getByTestId('weather-card');
    const errorMessage = page.getByTestId('error-message');

    const hasWeather = await weatherCard.isVisible().catch(() => false);
    const hasError = await errorMessage.isVisible().catch(() => false);

    expect(hasWeather || hasError).toBe(true);
  });

  test('should render weather timeline when weather loads', async ({ page }) => {
    await page.waitForTimeout(5000);

    const weatherCard = page.getByTestId('weather-card');

    if (await weatherCard.isVisible().catch(() => false)) {
      await expect(
        page.getByTestId('weather-timeline')
      ).toBeVisible();
    }
  });
});