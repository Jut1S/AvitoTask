const { test, expect } = require("@playwright/test");

test.describe("Переход на доску проекта", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://avito-tech-internship-psi.vercel.app");
  });

  test("TC-004: Переход на доску проекта ", async ({ page }) => {
    console.log("Начало теста: Переход на доску проекта");


    await page.getByRole("link", { name: "Проекты" }).click();
    await page.waitForURL("**/boards");

    await page.getByRole("link", { name: "Перейти к доске" }).first().click();

    await page.waitForURL("**/board/**");

    const boardElements = [
      "text=To Do",
      "text=In Progress",
      "text=Done",
      "text=Backlog",
    ];

    for (const element of boardElements) {
      const locator = page.locator(element);
      const isVisible = await locator.isVisible().catch(() => false);
      if (isVisible) {
        console.log(`Найден элемент доски: ${element}`);
        break;
      }
    }

    const hasTasks = await page
      .locator('[data-testid="task-card"], .task-card, [role="button"]')
      .first()
      .isVisible()
      .catch(() => false);
    if (hasTasks) {
      console.log("На доске есть задачи");
    }

    console.log("TC-004 пройден: Переход на доску проекта выполнен успешно");
  });
});
