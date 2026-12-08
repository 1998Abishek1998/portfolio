import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("loads, and every nav link scrolls to its section", async ({ page, isMobile }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Software Engineer");

  for (const [name, id] of [
    ["About", "about"],
    ["Project", "project"],
    ["Work", "work"],
    ["Contact", "contact"],
  ]) {
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation").getByRole("link", { name, exact: true }).click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
  expect(pageErrors).toEqual([]);
});

test("has no automatically detectable accessibility problems", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  // Wait for the fade-in, which would otherwise read as low contrast.
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.html)])).toEqual([]);
});
