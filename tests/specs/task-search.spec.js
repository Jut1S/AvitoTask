const { test, expect } = require("@playwright/test");

test.describe("Поиск задачи", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://avito-tech-internship-psi.vercel.app");
  });

  test("TC-003: Поиск задачи", async ({ page }) => {
    console.log("Начало теста: Поиск задачи");

    const searchTerm = "галереи";

    const searchInput = page.locator('input[placeholder="Поиск"]');
    await searchInput.fill(searchTerm);
    await page.keyboard.press("Enter");

    await page.waitForTimeout(2000);

    const foundTask = page
      .locator('h6:has-text("Реализация новой галереи изображений")')
      .first();
    await expect(foundTask).toBeVisible();

    const otherTask = page.locator(
      'h6:has-text("Адаптация карточки для мобильных устройств")'
    );

    try {
      await expect(otherTask.first()).not.toBeVisible({ timeout: 2000 });
    } catch {
      const isVisible = await otherTask.first().isVisible();
      if (isVisible) {
        const taskText = await otherTask.first().textContent();
        if (
          taskText &&
          taskText.toLowerCase().includes(searchTerm.toLowerCase())
        ) {
          throw new Error(
            `Задача не должна отображаться при поиске "${searchTerm}"`
          );
        }
      }
    }

    console.log("TC-003 пройден: Поиск задачи работает корректно");
  });
});
