const { test, expect } = require("@playwright/test");

test.describe("Открытие карточки задачи", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://avito-tech-internship-psi.vercel.app");
  });

  test("TC-002: Открытие карточки задачи", async ({ page }) => {
    console.log("Начало теста: Открытие карточки задачи");

    const taskHeading = page
      .getByRole("heading", { name: "Реализация новой галереи изображений" })
      .first();
    await taskHeading.click();

    await expect(
      page.locator('[role="dialog"], .MuiModal-root').first()
    ).toBeVisible();

    console.log("TC-002 пройден: Карточка задачи успешно открыта");
  });
});
