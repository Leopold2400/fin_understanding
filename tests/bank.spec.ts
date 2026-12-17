import { expect, test } from "@playwright/test";
test("question bank supports selections across filters, solutions, saved questions and separate question history", async ({
  page,
}) => {
  await page.goto("/");
  const click = async (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Question bank");
  const bank = page.locator(".bank");
  await expect(bank).toContainText("1,040 results");
  await click("Next");
  await expect(bank).toContainText("Page 2 of 87");
  await click("Previous");
  const search = page.getByLabel("Search questions");
  await search.fill("Opening equity is");
  await expect(bank).toContainText("1 result");
  await click("Bookmark question");
  await bank.getByRole("checkbox").check();
  await bank.locator("summary").click();
  await expect(bank.locator("a")).toHaveAttribute("href", /openstax/);
  await search.fill("paying an existing supplier");
  await bank.getByRole("checkbox").check();
  await click("Practise selected · 2");
  await page.getByPlaceholder("Enter a number").fill("999");
  await click("Check answer");
  await click("Next question");
  await click("False");
  await click("Check answer");
  await click("View results");
  await expect(page.getByText("1 / 2 correct")).toBeVisible();
  await click("Back to question bank");
  await click("Clear selection");
  await click("Clear filters");
  const filter = (name: string) =>
    page.getByRole("combobox", { name, exact: true });
  await filter("Status").selectOption({ label: "Last answer incorrect" });
  await expect(bank).toContainText("0/1 correct");
  await bank.locator("summary").first().click();
  await expect(bank).toContainText("Attempt history");
  await page.reload();
  await click("Question bank");
  await filter("Status").selectOption({ label: "Bookmarked" });
  await expect(bank.locator(".bankItem")).toHaveCount(1);
  await page.setViewportSize({ width: 360, height: 740 });
  await filter("Format").selectOption({ label: "True or false" });
  await expect(bank).toContainText("No questions match");
  await click("Clear filters");
  await expect(bank.locator(".bankItem")).toHaveCount(12);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test("linked exhibit keeps inputs stable through the decision and records each skill", async ({
  page,
}) => {
  await page.goto("/");
  const click = async (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Question bank");
  const search = page.getByLabel("Search questions");
  await search.fill("Harbour service ledger");
  await page
    .getByRole("button", { name: "Practise full exhibit" })
    .first()
    .click();
  const table = page.locator("form .drillTable");
  const before = await table.innerText();
  const fee = Number(await table.locator("td").first().textContent());
  for (const answer of [fee - 60, 8, fee - 40, 28, 40, fee - 68]) {
    expect(await table.innerText()).toBe(before);
    await page.getByPlaceholder("Enter a number").fill(String(answer));
    await click("Check answer");
    await expect(page.getByRole("status")).toContainText("Well done");
    await click("Next question");
  }
  await click("Receivables grow more than accruals");
  await click("Check answer");
  await click("View results");
  await expect(page.getByText("7 / 7 correct")).toBeVisible();
  await click("Back to question bank");
  await expect(page.locator(".bankItem > .line span.positive")).toHaveCount(7);
});
