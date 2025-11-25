const { test, expect } = require("@playwright/test");

test.describe("Создание задачи", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://avito-tech-internship-psi.vercel.app");
  });

  test("TC-001: Создание задачи", async ({ page }) => {
    console.log("Начало теста: Создание задачи");

    await page.click("text=Создать задачу");
    await page.waitForSelector("text=Создание задачи", { timeout: 10000 });

    await page.fill("text=Название * >> .. >> input", "Автотест: Новая задача");
    await page.fill(
      "text=Описание >> .. >> textarea",
      "Описание автотестовой задачи"
    );

    await page.click('text=Проект * >> .. >> [role="combobox"]');
    await page.waitForSelector('[role="listbox"]', { timeout: 5000 });
    await page.click(
      '[role="listbox"] [role="option"]:has-text("Редизайн карточки товара")'
    );

    await page.click('text=Приоритет * >> .. >> [role="combobox"]');
    await page.waitForSelector('[role="listbox"]', { timeout: 5000 });
    await page.click('[role="listbox"] [role="option"]:has-text("High")');

    await page.click('text=Исполнитель * >> .. >> [role="combobox"]');
    await page.waitForSelector('[role="listbox"]', { timeout: 5000 });
    await page.click(
      '[role="listbox"] [role="option"]:has-text("Александра Ветрова")'
    );

    const createButton = page
      .locator('button:has-text("Создать"):not([disabled])')
      .last();
    await createButton.click();

    await page.waitForSelector("text=Создание задачи", {
      state: "hidden",
      timeout: 5000,
    });

    await expect(
      page.locator('h6:has-text("Автотест: Новая задача")').first()
    ).toBeVisible({ timeout: 10000 });

    console.log("TC-001 пройден: Задача успешно создана");
  });
});
