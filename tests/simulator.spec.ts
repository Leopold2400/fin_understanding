import { test, expect, type Page } from "@playwright/test";
import { roles, type Request } from "../src/simulator/briefs";

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
async function start(page: Page, index: number) {
  await button(page, "Analyst simulator").click();
  await page.locator(".roleCard").nth(index).click();
}
const openTask = (page: Page, job: Request) =>
  page.locator(".mailRow").filter({ hasText: job.subject }).click();
async function fillChecks(page: Page, job: Request, correct = true) {
  const fields = page.getByPlaceholder("Enter a number");
  for (const [i, [, number]] of job.checks.entries()) {
    await fields.nth(i).fill(correct ? number.toFixed(2) : "999999");
  }
  await page
    .getByRole("radio", { name: job.diagnostic[correct ? 1 : 2], exact: true })
    .check();
}
const fits = async (page: Page) =>
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
test.beforeEach(async ({ page }) => {
  page.on("pageerror", (error) => {
    throw error;
  });
  await page.goto("/");
});
for (const [index, role] of roles.entries()) {
  test(role.title + " completes a working day", async ({ page }) => {
    test.setTimeout(40000);
    await start(page, index);
    if (index === 3) await page.setViewportSize({ width: 360, height: 800 });
    if (index === 4) await page.context().setOffline(true);
    await fits(page);
    for (const [i, job] of role.tasks.entries()) {
      await openTask(page, job);
      await fillChecks(page, job);
      const submit = button(page, "Submit simulated reply");
      await expect(submit).toBeDisabled();
      await page.locator(".replyForm textarea").fill(job.reply);
      await fits(page);
      await submit.click();
      await expect(
        page.getByText("3 / 3 checks correct", { exact: true }),
      ).toBeVisible();
      await expect(page.locator(".sim .sourceLink")).toHaveAttribute(
        "href",
        /^https:\/\/github\.com\/openstax\//,
      );
      await page.locator(".simRubric input").first().check();
      await fits(page);
      await button(
        page,
        i === 2 ? "View day review" : "Return to inbox",
      ).click();
    }
    const report = page.locator(".dayReport");
    for (const score of ["9 / 9", "3 / 3", "3 / 9", "90 XP"])
      await expect(report).toContainText(score);
    await fits(page);
    page.once("dialog", (dialog) => dialog.accept());
    await button(page, "Replay workday").click();
    await expect(page.locator(".sim")).toContainText(
      "0 of 3 submitted · 90 XP",
    );
  });
}
test("drafts, evidence, missed deadlines and review links survive navigation", async ({
  page,
}) => {
  test.setTimeout(40000);
  const role = roles[0];
  await start(page, 0);
  for (const [i, job] of role.tasks.entries()) {
    await openTask(page, job);
    await page.getByRole("button", { name: /^Ask / }).click();
    await fillChecks(page, job, false);
    const note = page.locator(".replyForm textarea");
    await note.fill("Recheck this before the meeting.");
    if (i === 0) {
      await page.reload();
      await start(page, 0);
      await openTask(page, job);
      await expect(note).toHaveValue("Recheck this before the meeting.");
      await expect(page.getByRole("button", { name: /^Ask / })).toHaveCount(0);
      await expect(page.locator(".simClock")).toContainText("09:00");
    }
    await button(page, "Submit simulated reply").click();
    await expect(
      page.getByText("0 / 3 checks correct", { exact: true }),
    ).toBeVisible();
    await expect(page.locator(".sim")).toContainText(
      i === 0
        ? "Sent 10:30 · On time"
        : i === 1
          ? "Sent 13:10 · Late"
          : "Sent 16:20 · Late",
    );
    await button(page, i === 2 ? "View day review" : "Return to inbox").click();
  }
  await expect(page.locator(".dayReport")).toContainText("1 / 3");
  const lesson = page.locator(".simStudy button").first();
  const topic = await lesson.innerText();
  await lesson.click();
  await expect(page.locator(".sim")).toHaveCount(0);
  await expect(
    page.getByText(topic.trim(), { exact: true }).first(),
  ).toBeVisible();
});
test("phone role chooser keeps the workday details visible in dark mode", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await button(page, "Dark theme").click();
  await button(page, "Menu").click();
  await button(page, "Analyst simulator").click();
  const intro = page.locator(".simIntro");
  await expect(intro).toHaveCSS("background-image", /linear-gradient/);
  expect(await intro.evaluate((el) => el.clientWidth >= el.scrollWidth)).toBe(
    true,
  );
  await expect(page.locator(".simInfo")).toContainText("9 scored checks");
  await fits(page);
});
