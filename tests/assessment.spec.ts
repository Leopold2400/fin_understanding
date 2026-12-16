import { test, expect, type Page } from "@playwright/test";
import { tracks } from "../src/assessment/interviews";
import { files } from "../src/assessment/reviews";
const click = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true }).click();
const card = (p: Page, i: number) => p.locator(".assessCard").nth(i).click();
const value = (p: Page) => p.getByPlaceholder("Enter a number");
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
for (const [i, t] of tracks.entries()) {
  test("mock interview · " + t.title, async ({ page }) => {
    await click(page, "Interview mode");
    await card(page, i);
    if (i === 2) await page.setViewportSize({ width: 360, height: 800 });
    if (i === 5) await page.context().setOffline(true);
    for (const [j, q] of t.build(0).entries()) {
      await expect(page.locator(".qaCard")).toContainText(q.title);
      await value(page).fill(q.answer.toFixed(2));
      await expect(
        page.getByRole("button", { name: "Submit answer" }),
      ).toBeDisabled();
      await page
        .getByLabel("Explain your reasoning")
        .fill("My estimate is based on the stated assumptions.");
      await fits(page);
      await click(page, "Submit answer");
      await expect(page.locator(".assessFeedback")).toContainText(
        "Correct calculation",
      );
      await expect(page.locator(".qaCard")).toContainText(q.model);
      await page.locator(".criteria input").first().check();
      await fits(page);
      await click(page, j === 3 ? "View interview review" : "Next question");
    }
    await expect(page.locator(".assessReport")).toContainText("4 / 4");
    await expect(page.locator(".assessReport")).toContainText("4 / 8");
    await expect(page.locator(".assessReport")).toContainText("40 XP");
    await fits(page);
    await page.locator(".reportRow button").first().click();
    await expect(page.locator(".criteria input").first()).toBeChecked();
    await click(page, "View interview review");
    page.once("dialog", (d) => d.accept());
    await click(page, "Replay interview");
    await expect(page.locator(".promptText")).toHaveText(t.build(1)[0].ask);
    await expect(page.locator(".assess")).toContainText("40 XP earned");
  });
}
test("timer survives reload, honours hints and distinguishes a sign error", async ({
  page,
}) => {
  await page.clock.install();
  await click(page, "Interview mode");
  await page.getByLabel("Use a countdown").check();
  await card(page, 0);
  await click(page, "Show hint · half XP");
  await value(page).fill("3");
  await page.getByLabel("Explain your reasoning").fill("Cash tax saving");
  await page.clock.fastForward(124000);
  await expect(page.locator(".qaCard")).toContainText("Over by");
  await page.reload();
  await click(page, "Interview mode");
  await card(page, 0);
  await expect(page.getByLabel("Explain your reasoning")).toHaveValue(
    "Cash tax saving",
  );
  await expect(page.locator(".assessHint")).toBeVisible();
  await click(page, "Submit answer");
  await expect(page.locator(".qaCard")).toContainText("Over target");
  await expect(page.locator(".assess")).toContainText("5 XP earned");
  await click(page, "Next question");
  await value(page).fill("14");
  await page.getByLabel("Explain your reasoning").fill("NWC rises by 14");
  await click(page, "Submit answer");
  await expect(page.locator(".assessFeedback")).toContainText("Check the sign");
  await expect(page.locator(".assessFeedback")).toContainText(
    "Correct answer -14",
  );
  await click(page, "Next question");
  for (const q of tracks[0].build(0).slice(2)) {
    await value(page).fill(String(q.answer));
    await page.getByLabel("Explain your reasoning").fill("Calculation");
    await click(page, "Submit answer");
    await click(
      page,
      q.title === "Offer bridge" ? "Next question" : "View interview review",
    );
  }
  await expect(page.locator(".assessReport")).toContainText("3 / 4");
  await expect(page.locator(".assessReport")).toContainText("25 XP");
  await page.locator(".reportRow .link").click();
  await expect(page.locator(".assess")).toHaveCount(0);
});
test("review every file, retain scores and support phone layout offline", async ({
  page,
  context,
}) => {
  test.setTimeout(40000);
  await click(page, "Error detection");
  await page.setViewportSize({ width: 360, height: 780 });
  await click(page, "Dark theme");
  await context.setOffline(true);
  for (const [i, f] of files.entries()) {
    await card(page, i);
    await value(page).fill(f.answer.toFixed(2));
    await expect(
      page.getByRole("button", { name: "Submit review" }),
    ).toBeDisabled();
    for (const [j, [, wrong]] of f.lines.entries())
      if (wrong) await page.locator(".auditSheet input").nth(j).check();
    await fits(page);
    await click(page, "Submit review");
    await expect(page.locator(".auditResult")).toHaveCount(f.lines.length);
    await expect(page.locator(".assessFeedback")).toContainText(
      "File score · 2 / 2",
    );
    await expect(page.locator(".qaCard")).toContainText(f.working);
    await fits(page);
    await click(page, "All files");
  }
  await expect(page.locator(".assess")).toContainText(
    "10 of 10 files completed",
  );
  await card(page, 0);
  page.once("dialog", (d) => d.accept());
  await click(page, "Retry file");
  await expect(page.locator(".assess")).toContainText("20 XP earned");
});
test("restore a draft and explain missed errors and false alarms", async ({
  page,
}) => {
  await click(page, "Error detection");
  await card(page, 0);
  await page.locator(".auditSheet input").first().check();
  await value(page).fill("40");
  await click(page, "Settings");
  const download = page.waitForEvent("download");
  await click(page, "Export progress");
  const path = await (await download).path();
  await click(page, "Error detection");
  await card(page, 0);
  await value(page).fill("35");
  await click(page, "Settings");
  page.once("dialog", (d) => d.accept());
  await page.locator("input[type=file]").setInputFiles(path);
  await click(page, "Error detection");
  await card(page, 0);
  await expect(value(page)).toHaveValue("40");
  await expect(page.locator(".auditSheet input").first()).toBeChecked();
  await click(page, "Submit review");
  await expect(page.getByText("False alarm", { exact: true })).toHaveCount(1);
  await expect(page.getByText("Missed error", { exact: true })).toHaveCount(3);
  await expect(page.locator(".assessFeedback")).toContainText("0 / 2");
});
