import { test, expect } from "@playwright/test";

test.describe("Portfolio E2E & Responsive Suite", () => {
  test("renders all core portfolio sections and updated experience entries", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    // Core sections present
    for (const id of ["home", "about", "experience", "skills", "projects", "services", "achievements", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }

    // Experience section contains Nooliq Technologies (Junior Full Stack Developer), Freelancer, Devopstrio, IBM
    const exp = page.locator("#experience");
    await expect(exp).toContainText("Nooliq Technologies, Pallikaranai, Chennai");
    await expect(exp).toContainText("Junior Full Stack Developer");
    await expect(exp).toContainText("Oct 2026 – Present");
    await expect(exp).toContainText("Noolbook");
    await expect(exp).toContainText("Auraphoenix");
    await expect(exp).toContainText("Devopstrio");
    await expect(exp).toContainText("IBM SkillsBuild & AICTE");
  });

  test("does not mutate browser URL on scroll, and updates URL on nav click", async ({ page, isMobile }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    expect(page.url()).not.toContain("#");

    // Scroll down manually and verify URL does not auto-jump to #about / #skills
    await page.evaluate(() => window.scrollTo(0, 1800));
    await page.waitForTimeout(400);
    expect(page.url()).not.toContain("#about");
    expect(page.url()).not.toContain("#skills");

    // Click Skills nav link (desktop nav or mobile menu)
    if (isMobile) {
      await page.locator(".mobile").click();
      await expect(page.locator(".mobile-menu.open")).toBeVisible();
      await page.locator('.mobile-nav a[href="#skills"]').click();
    } else {
      await page.locator('.nav a[href="#skills"]').click();
    }

    await expect(page).toHaveURL(/#skills$/);

    // Click About nav link
    if (isMobile) {
      await page.locator(".mobile").click();
      await expect(page.locator(".mobile-menu.open")).toBeVisible();
      await page.locator('.mobile-nav a[href="#about"]').click();
    } else {
      await page.locator('.nav a[href="#about"]').click();
    }

    await expect(page).toHaveURL(/#about$/);
  });

  test("has no horizontal overflow across Experience & Devopstrio cards", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const exp = page.locator("#experience");
    await exp.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);

    const overflow = await page.evaluate(() => {
      const docOverflow = document.documentElement.scrollWidth - window.innerWidth;
      const awardCards = Array.from(document.querySelectorAll(".award-card-full"));
      const clippedCards = awardCards.filter((el) => el.getBoundingClientRect().right > window.innerWidth + 2).length;
      return { docOverflow, clippedCards, awardCount: awardCards.length };
    });

    expect(overflow.awardCount).toBeGreaterThanOrEqual(3);
    expect(overflow.docOverflow).toBeLessThanOrEqual(2);
    expect(overflow.clippedCards).toBe(0);
  });

  test("opens and closes Devopstrio award modal and Achievements certificate modal", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    // Devopstrio award modal (scroll to center to avoid fixed header)
    const firstAward = page.locator(".award-card-full").first();
    await firstAward.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(400);
    await firstAward.click();
    await expect(page.locator(".img-modal-overlay")).toBeVisible();
    await page.locator(".img-modal-close").click();
    await expect(page.locator(".img-modal-overlay")).toBeHidden();

    // Achievements certificate modal (carousel auto-scrolls, so click with force)
    const firstCert = page.locator(".cert-card").first();
    await firstCert.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(400);
    await firstCert.click({ force: true });
    await expect(page.locator(".cert-modal-overlay")).toBeVisible();
    await page.locator(".modal-close").click();
    await expect(page.locator(".cert-modal-overlay")).toBeHidden();
  });

  test("GET /api/projects responds 200 with JSON array", async ({ request }) => {
    const res = await request.get("/api/projects");
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
  });

  test("protects /dashboard by redirecting unauthenticated users to /login", async ({ page }) => {
    await page.goto("/dashboard", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/login/);
    await expect(page.locator("body")).toContainText(/Password|OTP/i);
  });
});
