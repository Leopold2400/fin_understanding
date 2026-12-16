import { test, expect, type Page } from "@playwright/test";
import { report } from "../src/lab/reports";
import { defaults, titles, models } from "../src/finance/models";
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
test.beforeEach(async ({ page }) => {
  page.on("pageerror", (err) => {
    throw err;
  });
  await page.goto("/");
  await button(page, "Modelling lab").click();
});
test("statement errors, presets, editable inputs, persistence and independent workbooks", async ({
  page,
}) => {
  const metrics = page.locator(".metrics");
  await expect(metrics).toContainText("£17.65m");
  await page.getByLabel("Scenario").selectOption({ label: "Late receipts" });
  await expect(metrics).toContainText("£4.65m");
  await page.getByLabel("Receipts from customers").fill("120");
  await expect(page.getByRole("alert")).toContainText("Receipts exceed");
  await expect(button(page, "Guided exercise")).toBeDisabled();
  await page.getByLabel("Receipts from customers").fill("100");
  await expect(metrics).toContainText("£19.65m");
  await button(page, "DCF valuation").click();
  await expect(metrics).toContainText("£174.59m");
  await page.getByLabel("Annual sales growth").fill("10");
  await expect(metrics).not.toContainText("£174.59m");
  await page.reload();
  await button(page, "Modelling lab").click();
  await expect(page.getByLabel("Annual sales growth")).toHaveValue("10");
  await button(page, "Three statements").click();
  await expect(metrics).toContainText("£19.65m");
  await button(page, "Reset").click();
  await expect(metrics).toContainText("£17.65m");
});
test("sensitivity tables and operating scenarios", async ({ page }) => {
  await button(page, "DCF valuation").click();
  await page.getByLabel("Risk-free rate").fill("0");
  await page.getByLabel("Perpetual growth").fill("6");
  await expect(page.getByRole("alert")).toContainText("WACC");
  await button(page, "Restore base case").click();
  await expect(page.locator(".matrix .centre")).toHaveText("174.59");
  await page.locator(".matrix tbody button").first().focus();
  await expect(page.locator(".matrixRead")).toContainText(
    "above current model",
  );
  for (const title of ["DCF valuation", "LBO returns", "Three statements"]) {
    await button(page, title).click();
    const scenarios = page.getByLabel("Scenario");
    for (const label of await scenarios.locator("option").allTextContents()) {
      await scenarios.selectOption({ label });
      await expect(page.locator(".metrics")).toBeVisible();
      await expect(page.locator(".schedule").first()).toBeVisible();
      await expect(page.locator(".lab")).not.toContainText(
        /NaN|Infinity|undefined/,
      );
    }
  }
});
for (const model of models) {
  test(
    titles[model] + " guided exercise and stored result",
    async ({ page }) => {
      const data = report(model, defaults(model));
      await button(page, titles[model]).click();
      await button(page, "Guided exercise").click();
      await expect(page.locator(".schedule")).toHaveCount(0);
      for (const step of data.steps) {
        await expect(
          page.getByRole("heading", { name: step.title, exact: true }),
        ).toBeVisible();
        await page
          .getByPlaceholder("Enter a number")
          .fill(step.answer.toFixed(2));
        await button(page, "Check answer").click();
        await expect(page.getByRole("status")).toContainText("Correct");
        await button(page, "Next step").click();
      }
      const j = data.judgement;
      await button(page, j.choices[j.answer][0]).click();
      await button(page, "Check answer").click();
      await button(page, "View results").click();
      await expect(page.getByText("Model walkthrough complete")).toBeVisible();
      await button(page, "Explore the workbook").click();
      await expect(
        page.getByText("Personal best · 100% unaided"),
      ).toBeVisible();
      await page.reload();
      await button(page, "Modelling lab").click();
      await expect(
        page.getByText("Personal best · 100% unaided"),
      ).toBeVisible();
    },
  );
}
test("mobile lab layout and offline exercise with hint", async ({
  page,
  context,
}) => {
  await context.setOffline(true);
  await page.setViewportSize({ width: 360, height: 770 });
  for (const title of Object.values(titles)) {
    await button(page, title).click();
    await expect(page.locator(".metrics")).toBeInViewport();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(360);
  }
  await button(page, "Guided exercise").click();
  await button(page, "Show hint").click();
  await page.getByPlaceholder("Enter a number").fill("0");
  await button(page, "Check answer").click();
  await expect(page.getByRole("status")).toContainText(
    "Review the calculation",
  );
});
