import { topics } from "../src/content/academy";
import { test, expect, type Page } from "@playwright/test";
function click(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true }).click();
}
test.beforeEach(async ({ page }) => {
  page.on("pageerror", (e) => {
    throw e;
  });
  await page.goto("/");
  await expect(page.getByText("Learning overview")).toBeVisible();
});
test("knowledge check and storage", async ({ page }) => {
  await click(page, "Start lesson");
  await click(page, "Bookmark lesson");
  await click(page, "Start knowledge check");
  await page.getByText(/Operating cash inflow, unchanged profit/).click();
  await click(page, "Check answer");
  await click(page, "Next question");
  const n = (await page.locator("form h2").innerText()).match(/£(\d+)m/)![1];
  await page.getByPlaceholder("Enter a number").fill(n);
  await page.keyboard.press("Enter");
  await click(page, "View results");
  await expect(page.getByText("2 / 2 correct")).toBeVisible();
  await page.reload();
  await expect(page.getByText("20 XP", { exact: true })).toBeVisible();
  await expect(page.getByText("1 / 78")).toBeVisible();
  await click(page, "Bookmarks");
  await expect(page.getByText("The three financial statements")).toBeVisible();
});
test("daily challenge resumes and result is retained", async ({ page }) => {
  await click(page, "Start challenge");
  for (let i = 0; i < 10; i++) {
    if (i === 2) {
      await page.reload();
      await click(page, "Resume challenge");
    }
    await expect(
      page.getByText("Question " + (i + 1) + " of 10"),
    ).toBeVisible();
    if (i % 2 === 0) await page.getByPlaceholder("Enter a number").fill("900");
    else await page.locator(".option").first().click();
    await click(page, "Check answer");
    await click(page, i === 9 ? "View results" : "Next question");
  }
  await expect(page.getByText("Daily challenge complete")).toBeVisible();
  await page.reload();
  await click(page, "View results");
  await expect(page.locator("details")).toHaveCount(10);
  await page.getByText("Answer review").scrollIntoViewIfNeeded();
  await page.locator("summary").first().click();
  await page.getByText("Try a similar calculation").first().click();
  await expect(page.getByPlaceholder("Enter a number")).toBeVisible();
});
test("phone layout, notes, settings, search and theme", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 780 });
  await click(page, "Dark theme");
  await click(page, "Menu");
  await click(page, "Settings");
  await page.getByLabel("First name").fill("Alex");
  await page.getByLabel("Example currency").selectOption("€");
  await page.keyboard.press("Control+k");
  await page
    .getByPlaceholder("Search lessons, modules or formulas")
    .fill("cost of capital");
  await page
    .getByRole("button", { name: /Cost of capital Advanced/ })
    .first()
    .click();
  await click(page, "Take notes");
  await page.getByRole("textbox").fill("Check the debt tax shield");
  await click(page, "Save note");
  await page.reload();
  await expect(page.getByText("Welcome back, Alex")).toBeVisible();
  await expect(page.getByTitle("Light theme")).toBeVisible();
  await click(page, "Menu");
  await click(page, "Notebook");
  await expect(page.getByText("Check the debt tax shield")).toBeVisible();
  for (const width of [320, 390, 768, 901, 1024, 1200, 1440]) {
    await page.setViewportSize({ width, height: 820 });
    await page.reload();
    await expect(page.locator("main")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});
test("filtered practice, history and review", async ({ page }) => {
  await click(page, "Practice");
  await page
    .getByRole("combobox", { name: "Module", exact: true })
    .selectOption("2");
  await page.getByLabel("Difficulty").selectOption("2");
  await page.getByLabel("Format").selectOption("1");
  await page.getByLabel("Session length").selectOption("1");
  await click(page, "Start practice · 1");
  const selected = (
    await page
      .locator("form small")
      .filter({ hasText: "· Advanced" })
      .innerText()
  ).split(" · ")[0];
  const lesson = topics.find((t) => t.title === selected);
  expect(lesson).toMatchObject({ area: 2, level: 2 });
  await page.getByText("Show hint", { exact: false }).click();
  await page.getByPlaceholder("Enter a number").fill("1000");
  await click(page, "Check answer");
  await click(page, "View results");
  await click(page, "Performance");
  await page.getByText("Incorrect answers only").click();
  await expect(page.locator("summary").last()).toContainText(selected);
  await click(page, "Practice");
  await click(page, "Review now");
  await expect(page.getByText(selected + " · Advanced")).toBeVisible();
});
test("standalone lesson works offline and export restores notes", async ({
  page,
  context,
}) => {
  await context.setOffline(true);
  await click(page, "Start lesson");
  await page.getByRole("slider").fill("40");
  await expect(
    page.getByText("Assets rise by £4m in cash plus £6m in receivables.", {
      exact: false,
    }),
  ).toBeVisible();
  await click(page, "Take notes");
  await page.getByRole("textbox").fill("Trade credit");
  await click(page, "Save note");
  await click(page, "Settings");
  const saved = page.waitForEvent("download");
  await click(page, "Export progress");
  const path = await (await saved).path();
  await click(page, "Notebook");
  await page.getByText("Trade credit").click();
  await page.getByRole("textbox").fill("");
  await click(page, "Save note");
  await expect(page.getByText("Trade credit")).toHaveCount(0);
  await click(page, "Settings");
  page.once("dialog", (d) => d.accept());
  await page.locator("input[type=file]").setInputFiles(path);
  await click(page, "Notebook");
  await expect(page.getByText("Trade credit")).toBeVisible();
});
