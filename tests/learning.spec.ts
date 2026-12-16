import { test, expect, type Page } from "@playwright/test";
import { initial, localDay } from "../src/progress";
import { find } from "../src/content/academy";
import { shift } from "../src/learning/metrics";
const click = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true }).click();
const fits = async (p: Page) =>
  expect(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBe(true);
test.beforeEach(async ({ page }) => {
  page.on("pageerror", (err) => {
    throw err;
  });
  await page.goto("/");
});
test("opposite working capital sign prompts an adaptive prerequisite and a timed review", async ({
  page,
}) => {
  await page.clock.install();
  await click(page, "Performance");
  await click(page, "Skills");
  const section = page
    .locator(".learnTopic")
    .filter({ hasText: find("working").title });
  await section.locator("summary").click();
  await section.getByText("Practise topic").click();
  const amount = (await page.locator("form h2").innerText()).match(
    /£(\d+)m/,
  )![1];
  await page.clock.fastForward(11000);
  await page.getByPlaceholder("Enter a number").fill(String(+amount + 2));
  await click(page, "Check answer");
  await expect(page.getByRole("status")).toContainText("Check the sign");
  await click(page, "Next question");
  await expect(page.locator("form")).toContainText(find("links").title);
  await click(page, "End session");
  await click(page, "Performance");
  await expect(page.locator(".learnTiles")).toContainText("1 timed answer");
  await click(page, "Skills");
  await expect(page.locator(".analytics")).toContainText("Reversed sign");
  await section.locator("summary").click();
  await expect(section).toContainText("Ready for review");
});
test("diagnostic covers two passes and starts personalised practice", async ({
  page,
}) => {
  test.setTimeout(45000);
  await click(page, "Practice");
  await click(page, "Take diagnostic");
  for (let i = 0; i < 14; i++) {
    await expect(page.locator("form")).toContainText(
      "Question " + (i + 1) + " of 14",
    );
    if (i % 2 === 0)
      await page.getByPlaceholder("Enter a number").fill("999999");
    else await page.locator("form .option").first().click();
    await click(page, "Check answer");
    await click(page, i === 13 ? "View results" : "Next question");
  }
  await expect(page.locator("h1")).toHaveText("Skills diagnostic complete");
  await expect(
    page.getByText("Accounting & Financial Statements", { exact: true }),
  ).toBeVisible();
  await click(page, "Start adaptive practice");
  await expect(page.locator("form")).toContainText("Question 1 of 5");
});
test("empty profile, weekly goal, career plan, persistence and offline mobile records", async ({
  page,
}) => {
  await page.getByLabel("Weekly goal").selectOption("5");
  await click(page, "Performance");
  await expect(page.locator(".learnTrend")).toContainText(
    "Complete a question",
  );
  await click(page, "Career");
  await page.getByLabel("Career focus").selectOption("2");
  await expect(page.locator(".analytics")).toContainText(
    "More evidence needed",
  );
  await expect(page.locator(".learnTopic")).toHaveCount(5);
  await page.reload();
  await expect(page.getByLabel("Weekly goal")).toHaveValue("5");
  await click(page, "Performance");
  await page.context().setOffline(true);
  await page.setViewportSize({ width: 360, height: 800 });
  await click(page, "Dark theme");
  for (const tab of ["Overview", "Skills", "Records", "Career"]) {
    await click(page, tab);
    await fits(page);
  }
  await expect(page.getByLabel("Career focus")).toHaveValue("2");
  await click(page, "Practise first topic");
  await expect(page.locator("form")).toContainText("Question 1 of 5");
});
test("older backup populates real trends and calendar without invented timing", async ({
  page,
}) => {
  const history = Array.from({ length: 14 }, (_, i) => {
    const d = shift(new Date(), i - 13);
    return {
      id: ["links", "time", "entry", "bridge", "margin", "expected", "bond"][
        i % 7
      ],
      choice: false,
      n: 10,
      time: +d,
      date: localDay(d),
      value: "5",
      correct: i % 2 === 0,
      hint: false,
      mode: "Practice",
      currency: "£",
      xp: i % 2 === 0 ? 10 : 0,
    };
  });
  await click(page, "Settings");
  page.once("dialog", (d) => d.accept());
  await page.locator("input[type=file]").setInputFiles({
    name: "old.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({ ...initial, history })),
  });
  await click(page, "Performance");
  await expect(page.locator(".learnTiles")).toContainText("0 timed answers");
  await expect(page.locator(".learnRadar circle")).toHaveCount(7);
  await click(page, "Last 30 days");
  await expect(
    page.locator(".learnTiles").first().locator("strong").first(),
  ).toHaveText("14");
  await page.getByLabel("Inspect trend date").fill("0");
  await expect(page.locator(".learnTrend")).toContainText("0 answers");
  const cursor = page.locator(".learnHeat button[aria-pressed=true]");
  await cursor.press("ArrowLeft");
  await expect(cursor).toHaveAttribute(
    "aria-label",
    new RegExp(localDay(shift(new Date(), -7))),
  );
  await page.getByLabel("Summary subject").selectOption("0");
  await expect(page.locator(".learnTiles strong").first()).toHaveText("2");
  await page.setViewportSize({ width: 360, height: 800 });
  await fits(page);
  await page.getByRole("button", { name: /^Accounting \d+%$/ }).click();
  await expect(page.getByLabel("Skill subject")).toHaveValue("0");
  await click(page, "Records");
  await expect(page.locator(".learnTiles strong").first()).toHaveText("14");
});
