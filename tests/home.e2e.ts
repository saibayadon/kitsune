import { expect, test } from '@playwright/test';

test('home page renders with Tailwind styles and the logo', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS(
    'text-transform',
    'uppercase',
  );

  const logo = page.getByRole('img', { name: 'React logo' });
  await expect(logo).toBeVisible();
  await expect
    .poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
});

test('heading and tab title change after one second', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    /^React \d\.\d{2}$/,
  );
  await expect(page).toHaveTitle(/^The title is React \d\.\d{2}$/);
});

test('home page loads without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/', { waitUntil: 'networkidle' });

  expect(errors).toEqual([]);
});
