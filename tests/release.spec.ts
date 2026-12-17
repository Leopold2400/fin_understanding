import { createServer } from "node:http";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { initial } from "../src/progress";
import { readFileSync } from "node:fs";

test("installed app reopens offline with local progress", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await page.getByTitle("Settings", { exact: true }).click();
  await expect(page.getByText(/^Ready offline/)).toBeVisible();
  expect(
    await page.evaluate(() => !!navigator.serviceWorker.controller),
  ).toBeTruthy();
  await page.getByLabel("First name").fill("Noor");
  await page.reload();
  await expect(page.getByText("Welcome back, Noor")).toBeVisible();
  await context.setOffline(true);
  await page.goto("/index.html?offline=true");
  await expect(page.getByText("Welcome back, Noor")).toBeVisible();
  await page.goto("/");
  await page.getByTitle("Question bank").click();
  await expect(page.locator("main h1")).toHaveText("Question bank");
});
test("standalone file is independent of the hosted service worker", async ({
  page,
  context,
}) => {
  const requests: string[] = [];
  page.on("request", (r) => requests.push(r.url()));
  await page.route("**/Academy.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: readFileSync("Academy.html"),
    }),
  );
  await page.goto("/Academy.html");
  await page.getByTitle("Settings", { exact: true }).click();
  await expect(page.getByText(/^Single-file edition/)).toBeVisible();
  await context.setOffline(true);
  await page.getByTitle("Learning modules").click();
  await expect(page.locator("main h1")).toBeVisible();
  expect(requests).toHaveLength(1);
});
test("damaged local profile stays untouched until a valid restore is confirmed", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByTitle("Settings", { exact: true }).click();
  await page.evaluate(async () => {
    await new Promise<void>((resolve, reject) => {
      const open = indexedDB.open("FinanceConsultingAcademy");
      open.onsuccess = () => {
        const db = open.result,
          transaction = db.transaction("profiles", "readwrite");
        transaction
          .objectStore("profiles")
          .put({ id: 1, data: { name: "Damaged" } });
        transaction.oncomplete = () => {
          db.close();
          resolve();
        };
        transaction.onerror = () => reject(transaction.error);
      };
      open.onerror = () => reject(open.error);
    });
  });
  await page.reload();
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByTitle("Settings", { exact: true }).click();
  // Reading the selected file is asynchronous. Wait for this specific dialogue
  // to finish before uploading the next file or navigating away.
  const restore = async (data: unknown, accept: boolean) => {
    const [type] = await Promise.all([
      page.waitForEvent("dialog").then(async (dialog) => {
        if (accept) await dialog.accept();
        else await dialog.dismiss();
        return dialog.type();
      }),
      page.locator("input[type=file]").setInputFiles({
        name: "local.json",
        mimeType: "application/json",
        buffer: Buffer.from(JSON.stringify(data)),
      }),
    ]);
    return type;
  };
  expect(await restore({ ...initial, daily: { items: [] } }, true)).toBe(
    "alert",
  );
  await expect(page.getByRole("alert")).toBeVisible();
  expect(await restore({ ...initial, name: "Cancelled" }, false)).toBe(
    "confirm",
  );
  await page.reload();
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByTitle("Settings", { exact: true }).click();
  expect(await restore({ ...initial, name: "Restored" }, true)).toBe("confirm");
  await expect(page.getByText(/Backup restored and saved/)).toBeVisible();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await page.getByLabel("First name").fill("Taylor");
  await page.reload();
  await expect(page.getByText("Welcome back, Taylor")).toBeVisible();
});
test("mobile keyboard navigation and focus return", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("aside .nav.active")).toBeFocused();
  await expect(page.locator(".workspace")).toHaveAttribute("inert", "");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
for (const dark of [false, true])
  test("accessibility scan " + (dark ? "dark" : "light"), async ({ page }) => {
    test.setTimeout(120000);
    await page.goto("/");
    if (dark) await page.getByTitle("Dark theme").click();
    for (const name of [
      "Dashboard",
      "Learning modules",
      "Practice",
      "Question bank",
      "Analyst simulator",
      "Interview mode",
      "Error detection",
      "Consulting cases",
      "Modelling lab",
      "Daily challenge",
      "Performance",
      "Formula library",
      "Bookmarks",
      "Notebook",
      "Settings",
    ]) {
      await page.getByTitle(name, { exact: true }).first().click();
      const res = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect
        .soft(
          res.violations.map((v) => [
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]),
          name,
        )
        .toEqual([]);
    }
  });

// Serve exactly the static files a project Pages site would receive, under a path prefix.
test("project subpath installs locally and keeps its own offline cache", async ({
  page,
  context,
}) => {
  const prefix = "/fin_understanding/";
  const types: Record<string, string> = {
    "index.html": "text/html",
    "manifest.webmanifest": "application/manifest+json",
    "sw.js": "text/javascript",
    "academy-192.png": "image/png",
    "academy-512.png": "image/png",
    "maskable.png": "image/png",
  };
  const server = createServer((req, res) => {
    const file = req.url?.startsWith(prefix)
      ? req.url.slice(prefix.length) || "index.html"
      : "";
    if (!Object.hasOwn(types, file)) {
      res.writeHead(404).end();
      return;
    }
    res
      .writeHead(200, { "Content-Type": types[file] })
      .end(readFileSync("dist/" + file));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const address = server.address();
    if (!address || typeof address === "string")
      throw new Error("Missing test port");
    const root = "http://127.0.0.1:" + address.port + prefix;
    await page.goto(root);
    await page.getByTitle("Settings", { exact: true }).click();
    await expect(page.getByText(/^Ready offline/)).toBeVisible();
    const meta = await page.evaluate(async () => {
      const manifest = await (
        await fetch(
          document.querySelector<HTMLLinkElement>('link[rel="manifest"]')!.href,
        )
      ).json();
      return {
        scope: (await navigator.serviceWorker.ready).scope,
        start: new URL(manifest.start_url, location.href).href,
        icons: await Promise.all(
          manifest.icons.map(async ({ src }: { src: string }) => {
            const i = new Image();
            i.src = src;
            await i.decode();
            return [i.naturalWidth, i.naturalHeight];
          }),
        ),
      };
    });
    expect(meta).toEqual({
      scope: root,
      start: root,
      icons: [
        [192, 192],
        [512, 512],
        [512, 512],
      ],
    });
    await context.setOffline(true);
    await page.reload();
    await expect(page.getByText("Learning overview")).toBeVisible();
  } finally {
    server.closeAllConnections();
    server.close();
  }
});
