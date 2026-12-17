import { test, expect, type Page } from "@playwright/test";
import { expansion } from "../src/content/expansion";
const click = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true }).click();
const lessons = (p: Page) => p.locator(".additions");
const fits = async (p: Page) =>
  expect(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBe(true);

test("new lessons lead to a filtered question set and a completed exhibit", async ({
  page,
}) => {
  await page.goto("/");
  await click(page, "Learning modules");
  await lessons(page).locator("summary").click();
  await expect(lessons(page).locator("strong")).toHaveCount(15);
  await lessons(page).getByText("Prepayments and monthly expenses").click();
  await expect(page.getByRole("link", { name: /OpenStax/ })).toHaveAttribute(
    "href",
    /m67850/,
  );
  await click(page, "Browse 10 questions on this topic");
  await expect(page.locator(".bankItem")).toHaveCount(10);
  await page
    .getByRole("button", { name: "Practise full exhibit" })
    .first()
    .click();
  const premium = Number(
    await page.locator("form .drillTable td").nth(1).textContent(),
  );
  for (const value of [
    premium / 12,
    6 + premium / 3,
    (premium * 2) / 3,
    (premium * 2) / 3 - 6,
    -premium,
  ]) {
    await page.getByPlaceholder("Enter a number").fill(String(value));
    await click(page, "Check answer");
    await expect(page.getByRole("status")).toContainText("Well done");
    await click(page, "Next question");
  }
  await click(page, "Part of the new payment funds future cover");
  await click(page, "Check answer");
  await click(page, "View results");
  await expect(page.getByText("6 / 6 correct")).toBeVisible();
  await click(page, "Back to question bank");
  await expect(page.locator(".bankItem > .line span.positive")).toHaveCount(6);
});
test("lesson credit and saved questions survive reload with the expanded syllabus", async ({
  page,
}) => {
  await page.goto("/");
  await click(page, "Learning modules");
  await lessons(page).locator("summary").click();
  await lessons(page).getByText("Unemployment and participation").click();
  await click(page, "Start knowledge check");
  await page
    .getByRole("button", { name: /Unemployment and participation both fall/ })
    .click();
  await click(page, "Check answer");
  await click(page, "Next question");
  const unemployed = Number(
    (await page.locator("form h2").innerText()).match(
      /and (\d+) are unemployed/,
    )![1],
  );
  await page.getByPlaceholder("Enter a number").fill(String(unemployed / 8));
  await click(page, "Check answer");
  await click(page, "View results");
  await expect(page.getByText("2 / 2 correct")).toBeVisible();
  await page.reload();
  await click(page, "Learning modules");
  await expect(lessons(page).locator("summary")).toContainText("1 completed");
  await lessons(page).locator("summary").click();
  await lessons(page).getByText("Unemployment and participation").click();
  await click(page, "Browse 10 questions on this topic");
  await page
    .getByRole("button", { name: "Bookmark question", exact: true })
    .first()
    .click();
  await page.reload();
  await click(page, "Question bank");
  await page
    .getByRole("combobox", { name: "Status", exact: true })
    .selectOption({ label: "Bookmarked" });
  await expect(page.locator(".bankItem")).toHaveCount(1);
  await expect(page.locator(".bankItem")).toContainText(
    "Unemployment and participation",
  );
});
test("all new lessons fit a small phone offline in dark mode", async ({
  page,
  context,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");
  await click(page, "Dark theme");
  await context.setOffline(true);
  for (const lesson of expansion) {
    await click(page, "Menu");
    await click(page, "Learning modules");
    await lessons(page).locator("summary").click();
    await fits(page);
    await lessons(page).getByText(lesson.title, { exact: true }).click();
    await expect(page.locator("main h1")).toHaveText(lesson.title);
    await fits(page);
  }
});
