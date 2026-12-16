import { test, expect, type Page } from "@playwright/test";
import { formats } from "../src/content/drills";
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const fits = async (page: Page) =>
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
test.beforeEach(async ({ page }) => {
  page.on("pageerror", (err) => {
    throw err;
  });
  await page.goto("/");
});
test("write and resume a case, complete seven stages and keep earned XP on restart", async ({
  page,
}) => {
  const cases = button(page, "Consulting cases");
  await cases.click();
  const card = page.locator(".caseCard").filter({ hasText: "Fenwick Motors" });
  await expect(page.locator(".caseCard")).toHaveCount(6);
  await card.click();
  const response = page.locator("textarea");
  await response.fill("Separate the frequency and severity of claims.");
  await button(page, "Compare reasoning").click();
  const next = button(page, "Next stage");
  await next.click();
  await page.locator(".picks input").first().check();
  await response.fill("Check repair records for changes.");
  await page.reload();
  await cases.click();
  await expect(card).toContainText("Resume case");
  await card.click();
  await expect(response).toHaveValue("Check repair records for changes.");
  await expect(page.locator(".picks input").first()).toBeChecked();
  for (const i of [1, 2, 3]) {
    if (i === 2) await page.locator(".picks input").first().check();
    if (i !== 3) {
      await expect(button(page, "Compare reasoning")).toBeDisabled();
      await page.locator(".picks input").nth(1).check();
      await expect(page.locator(".picks input").last()).toBeDisabled();
    }
    await response.fill(
      i === 3
        ? "The frequency rise adds £36 per van."
        : "Compare claims with cost per repair.",
    );
    await button(page, "Compare reasoning").click();
    await next.click();
  }
  await expect(page.locator(".exhibit")).toContainText("5,000");
  await page.getByPlaceholder("Enter a number").fill("20000");
  await button(page, "Check calculation").click();
  await expect(
    page.getByText("Correct calculation", { exact: true }),
  ).toBeVisible();
  await next.click();
  await response.fill("Losing six sales would outweigh savings.");
  await button(page, "Compare reasoning").click();
  await next.click();
  await response.fill(
    "Pilot inspection and monitor warranty rates and output.",
  );
  await button(page, "Submit recommendation").click();
  await page.locator(".caseLayout input[type=checkbox]").first().check();
  await button(page, "Finish case").click();
  await expect(page.locator(".caseLayout")).toContainText(
    "1 of 3 self-assessment criteria met",
  );
  await expect(page.locator(".caseLog")).toHaveCount(7);
  await button(page, "Explore cases").click();
  await expect(card).toContainText("Review case");
  await card.click();
  page.once("dialog", (d) => d.accept());
  await button(page, "Restart case").click();
  await expect(response).toHaveValue("");
  await expect(page.getByText("20 / 200 XP to next level")).toBeVisible();
  await button(page, "All cases").click();
  await expect(page.getByText("1 of 6 completed")).toBeVisible();
});
test("calculator changes update prices, measures and accessible charts, with independent storage", async ({
  page,
}) => {
  await button(page, "Modelling lab").click();
  await button(page, "Calculators").click();
  const kpi = page.locator(".metrics");
  await expect(kpi).toContainText("6.40%");
  await page.getByLabel("Weight in equities").fill("100");
  await expect(kpi).toContainText("18.00%");
  await page.locator(".plotPoint").first().focus();
  await expect(page.locator(".tooltipLab")).toContainText("7.00%");
  await page.getByLabel("Correlation").fill("-2");
  await expect(page.getByRole("alert")).toContainText("correlation");
  await button(page, "Restore base case").click();
  await button(page, "Bond valuation").click();
  await page.getByLabel("Yield to maturity").fill("4");
  await expect(kpi).toContainText("£100.00");
  await button(page, "Break-even").click();
  await page.getByLabel("Monthly capacity").fill("450");
  await expect(page.locator(".readout")).toContainText("exceeds capacity");
  await button(page, "Monte Carlo").click();
  const seed = page.getByLabel("Random seed");
  await seed.fill("1");
  const before = await kpi.textContent();
  await seed.fill("-0.5");
  await expect(page.getByRole("alert")).toBeVisible();
  await button(page, "New sample").click();
  await expect(kpi).toBeVisible();
  await seed.fill("1");
  await button(page, "New sample").click();
  await expect(kpi).not.toHaveText(before!);
  await seed.fill("1");
  await expect(kpi).toHaveText(before!);
  await page.getByLabel("Annual volatility").fill("0");
  await expect(page.locator(".plotPoint")).toHaveCount(1);
  await page.reload();
  await button(page, "Modelling lab").click();
  await expect(page.getByLabel("Annual volatility")).toHaveValue("0");
  await button(page, "Bond valuation").click();
  await expect(kpi).toContainText("£100.00");
});
for (const format of formats) {
  test(
    format + " supports submission, a worked review and a follow-up",
    async ({ page }) => {
      await button(page, "Practice").click();
      await page
        .getByRole("combobox", { name: "Format", exact: true })
        .selectOption({ label: format });
      await page.getByLabel("Session length").selectOption("1");
      await button(page, "Start practice · 1").click();
      await page.setViewportSize({ width: 375, height: 780 });
      const check = button(page, "Check answer");
      await expect(check).toBeDisabled();
      if (format === "Multiple select")
        await page.locator(".picks input").first().check();
      else if (format === "Sequence")
        await page
          .getByRole("button", { name: /Move down/ })
          .first()
          .click();
      else if (format === "Matching") {
        for (const select of await page.locator("form select").all())
          await select.selectOption({ index: 1 });
      } else if (
        format.endsWith("completion") ||
        format === "Applied calculation"
      ) {
        for (const input of await page.locator("form input").all())
          await input.fill("-10");
      } else await page.locator("form .option").first().click();
      await fits(page);
      await check.click();
      await expect(page.getByRole("status")).toContainText(
        "Analyst application",
      );
      await button(page, "View results").click();
      await page.locator("details summary").first().click();
      await expect(page.locator("details")).toContainText("Your answer");
      await fits(page);
      await button(page, "Practise this format again").click();
      await expect(page.locator("form")).toContainText(format);
    },
  );
}
test("calculator and consulting case screens fit small devices", async ({
  page,
}) => {
  await button(page, "Modelling lab").click();
  await button(page, "Calculators").click();
  await page.setViewportSize({ width: 320, height: 760 });
  for (const name of [
    "Portfolio risk",
    "Bond valuation",
    "Break-even",
    "Monte Carlo",
  ]) {
    await button(page, name).click();
    await fits(page);
  }
  await button(page, "Menu").click();
  await button(page, "Consulting cases").click();
  await fits(page);
  await page.locator(".caseCard").last().click();
  await fits(page);
});
