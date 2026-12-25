import { expect, test } from '@playwright/test';

test('homepage renders the portfolio identity and projects navigation', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Ibrahim Hafizhan Witsqa', level: 1 }),
  ).toBeVisible();

  await expect(page.getByRole('link', { name: /view all/i })).toHaveAttribute(
    'href',
    /projects\//,
  );
});

test('project category filters show only matching projects', async ({ page }) => {
  await page.goto('/projects/');

  const filterButtons = page.locator('.filter-pill');
  const allButton = page.locator('.filter-pill[data-filter="All"]');
  const cards = page.locator('#projects-grid .project-card');

  await expect(allButton).toBeVisible();
  await expect(cards.first()).toBeVisible();

  const categoryButton = filterButtons.nth(1);
  const category = await categoryButton.getAttribute('data-filter');
  expect(category).toBeTruthy();

  await categoryButton.click();

  const visibleCards = page.locator('#projects-grid .project-card:visible');
  await expect(visibleCards.first()).toBeVisible();

  const visibleCategories = await visibleCards.evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('data-category')),
  );
  expect(visibleCategories.length).toBeGreaterThan(0);
  expect(visibleCategories.every((value) => value === category)).toBe(true);

  await allButton.click();
  await expect(cards).toHaveCount(await cards.count());
  await expect(cards.last()).toBeVisible();
});

for (const route of ['/', '/projects/']) {
  test(`mobile layout has no horizontal page overflow: ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route);

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));

    expect(
      dimensions.content,
      `Horizontal overflow on ${route}: content width ${dimensions.content}px, viewport ${dimensions.viewport}px`,
    ).toBeLessThanOrEqual(dimensions.viewport);
  });
}
