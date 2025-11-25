class TaskTrackerPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto("/");
  }

  async createTask(taskData) {
    await this.page.click("text=Создать задачу");
    await this.page.waitForSelector("text=Создание задачи");

    await this.page.fill("text=Название * >> .. >> input", taskData.title);
    await this.page.fill(
      "text=Описание >> .. >> textarea",
      taskData.description
    );

    await this.page.click('text=Проект * >> .. >> [role="combobox"]');
    await this.page.click(
      `[role="listbox"] [role="option"]:has-text("${taskData.project}")`
    );

    await this.page.click('text=Приоритет * >> .. >> [role="combobox"]');
    await this.page.click(
      `[role="listbox"] [role="option"]:has-text("${taskData.priority}")`
    );

    await this.page.click('text=Исполнитель * >> .. >> [role="combobox"]');
    await this.page.click(
      `[role="listbox"] [role="option"]:has-text("${taskData.assignee}")`
    );

    await this.page
      .locator('button:has-text("Создать"):not([disabled])')
      .last()
      .click();
    await this.page.waitForSelector("text=Создание задачи", {
      state: "hidden",
    });
  }

  async searchTask(searchTerm) {
    await this.page.fill('input[placeholder="Поиск"]', searchTerm);
    await this.page.keyboard.press("Enter");
    await this.page.waitForTimeout(1000);
  }

  async openTaskByTitle(title) {
    await this.page.locator(`h6:has-text("${title}")`).first().click();
  }

  async goToProjects() {
    await this.page.getByRole("link", { name: "Проекты" }).click();
    await this.page.waitForURL("**/boards");
  }

  async goToFirstProjectBoard() {
    await this.page
      .getByRole("link", { name: "Перейти к доске" })
      .first()
      .click();
    await this.page.waitForURL("**/board/**");
  }

  async getTaskCount() {
    return await this.page.locator("h6").count();
  }

  async isTaskVisible(title) {
    return await this.page
      .locator(`h6:has-text("${title}")`)
      .first()
      .isVisible();
  }

  async isBoardLoaded() {
    const boardElements = [
      "text=To Do",
      "text=In Progress",
      "text=Done",
      "text=Backlog",
    ];
    for (const element of boardElements) {
      if (await this.page.locator(element).isVisible()) {
        return true;
      }
    }
    return false;
  }
}

module.exports = { TaskTrackerPage };
