import { expect, test } from "@playwright/test";

test("keeps key headings and contact details within the viewport", async ({ page }) => {
  await page.goto("/");
  for (const selector of ["#hero-title", "#about-title", "#build-record-title", "#contact-title", ".contact-link"]) {
    const element = page.locator(selector).first();
    await element.scrollIntoViewIfNeeded();
    const bounds = await element.boundingBox();
    expect(bounds.x).toBeGreaterThanOrEqual(-1);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(page.viewportSize().width + 1);
    expect(await element.evaluate((node) => node.scrollWidth <= node.clientWidth + 1)).toBeTruthy();
  }
});

test("navigates selected work projects and opens their GitHub and live modals", async ({ page }) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });

  await expect(page.locator(".portfolio-nav__links a[href='#work']")).toHaveAttribute("href", "#work");
  await page.locator("#work").scrollIntoViewIfNeeded();
  await expect(page.locator("#work-title")).toHaveText("Foodie");
  await expect(page.getByText("Open-source monorepo", { exact: true })).toBeVisible();
  await expect(page.getByRole("tab", { name: /Foodie/i })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tab", { name: /CardioAssist/i })).toHaveAttribute("aria-selected", "false");

  await page.locator(".project-stage").click();
  const foodieDialog = page.getByRole("dialog", { name: "Open Foodie" });
  await expect(foodieDialog).toBeVisible();
  await expect(foodieDialog.getByRole("link", { name: /GitHub Repository/i })).toHaveAttribute(
    "href",
    "https://github.com/AryanRaj261/Foodie",
  );
  await expect(foodieDialog.getByRole("link", { name: /Full Working Website/i })).toHaveAttribute(
    "href",
    "https://foodie-steel-theta.vercel.app/",
  );
  await page.keyboard.press("Escape");
  await expect(foodieDialog).not.toBeVisible();

  await page.getByRole("tab", { name: /CardioAssist/i }).click();
  await expect(page.locator("#work-title")).toHaveText("CardioAssist");
  await page.locator(".project-stage").click();
  const cardioDialog = page.getByRole("dialog", { name: "Open CardioAssist" });
  await expect(cardioDialog).toBeVisible();
  await expect(cardioDialog.getByRole("link", { name: /GitHub Repository/i })).toHaveAttribute(
    "href",
    "https://github.com/AryanRaj261/CardioAssist",
  );
  await expect(cardioDialog.getByRole("link", { name: /Full Working Website/i })).toHaveAttribute(
    "href",
    "https://cardioassist-mu.vercel.app/",
  );
  await page.keyboard.press("Escape");
  await expect(cardioDialog).not.toBeVisible();
});

test("shows the avatar without a video and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero video")).toHaveCount(0);
  await expect(page.getByRole("img", { name: "Aryan Raj" })).toBeVisible();
  await expect(page.locator(".hero-portrait img")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".hero-atmosphere__glow")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".hero-depth__rings")).toHaveCSS("animation-name", "none");
});

test("allows the visitor to pause and resume background motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const control = page.getByRole("button", { name: "Pause background motion" });
  await control.click();
  await expect(page.locator(".hero-atmosphere__glow")).toHaveCSS("animation-play-state", "paused");
  await expect(page.locator(".hero-depth__rings")).toHaveCSS("animation-play-state", "paused");
  await expect(page.locator(".hero-portrait img")).toHaveCSS("animation-play-state", "paused");
  await page.getByRole("button", { name: "Resume background motion" }).click();
  await expect(page.locator(".hero-atmosphere__glow")).toHaveCSS("animation-play-state", "running");
});

test("renders the 3D sculpture when WebGL is available on desktop", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Desktop visual enhancement");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const supportsWebGL = await page.evaluate(() => Boolean(document.createElement("canvas").getContext("webgl")));
  test.skip(!supportsWebGL, "WebGL is unavailable in this browser");
  const canvas = page.locator(".hero-sculpture canvas");
  await expect(canvas).toBeVisible();
  await expect.poll(() => canvas.evaluate((element) => element.width > 0 && element.height > 0)).toBeTruthy();
});

test("enables smooth scrolling only when motion is allowed", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Pointer motion is desktop-only");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
});

test("searches and closes the portfolio navigation palette", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Search portfolio" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Explore the portfolio" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("textbox", { name: "Search portfolio sections" }).fill("salesforce");
  await expect(dialog.getByRole("link", { name: "Experience" })).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Selected work" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("opens search with a keyboard shortcut and navigates to work", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Keyboard shortcut is desktop-focused");
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Search portfolio" })).toBeVisible();
  await page.getByRole("button", { name: "Search portfolio" }).focus();
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Explore the portfolio" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: "Selected work" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator("#work")).toBeInViewport();
});

test("keeps portfolio section navigation available on mobile", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile-only interaction");
  await page.goto("/");

  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("link", { name: "Experience" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
});

test("closes the mobile menu when switching to desktop", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile-only interaction");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.setViewportSize({ width: 1200, height: 800 });
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await expect(page.getByRole("link", { name: "Work" }).first()).toBeVisible();
});

test("keeps the portfolio command navigation destinations intact", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation" }).click();
  }
  await expect(page.getByRole("link", { name: "About" }).first()).toHaveAttribute("href", "#about");
  await expect(page.getByRole("link", { name: "Work" }).first()).toHaveAttribute("href", "#work");
  await expect(page.getByRole("link", { name: "Experience" }).first()).toHaveAttribute("href", "#experience");
  await expect(page.getByRole("link", { name: "Contact" }).first()).toHaveAttribute("href", "#contact");
});

test("switches and persists the color theme", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /Switch to .* mode/ });
  const before = await page.locator("html").getAttribute("data-theme");
  await toggle.click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", before || "");
  const selected = await page.locator("html").getAttribute("data-theme");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", selected);
});

test("opens the portfolio guide and answers a project question", async ({ page }) => {
  await page.goto("/");
  const launcher = page.getByRole("button", { name: "Open portfolio guide" });
  await launcher.click();

  const guide = page.getByRole("region", { name: "A quick way to explore." });
  await expect(guide).toBeVisible();
  await guide.getByRole("button", { name: "What does Aryan build?" }).click();
  await expect(guide.getByText(/frontend UI work/i)).toBeVisible();
  await guide.getByRole("button", { name: "Close portfolio guide" }).click();
  await expect(guide).not.toBeVisible();
});

test("answers consecutive portfolio guide questions", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open portfolio guide" }).click();
  const guide = page.getByRole("region", { name: "A quick way to explore." });
  await guide.getByRole("button", { name: "What does Aryan build?" }).click();
  await expect(guide.getByText(/frontend UI work/i)).toBeVisible();
  await guide.getByRole("button", { name: "How can I get in touch?" }).click();
  await expect(guide.getByText(/email Aryan directly/i)).toBeVisible();
});

test("renders deployment metadata from the configured site URL", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("head link[rel='canonical']")).toHaveAttribute("href", /my-portfolio-jade-nine-22\.vercel\.app/);
  await expect(page.locator("head meta[property='og:image']")).toHaveAttribute("content", /og-cover\.png$/);
});

test("offers a direct email contact path", async ({ page }) => {
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.getByRole("link", { name: /aryanraj9011@gmail.com/i })).toHaveAttribute("href", "mailto:aryanraj9011@gmail.com");
});

test("makes the résumé and portfolio case study easy to reach", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero-quick-info a")).toHaveAttribute("href", "/Resume.pdf");
  await expect(page.getByRole("heading", { name: "The portfolio you’re viewing" })).toBeAttached();
  await expect(page.getByRole("link", { name: "View source repository" })).toHaveAttribute("href", /github\.com\/AryanRaj261\/My_Portfolio/);
  await expect(page.getByRole("heading", { name: "CRM Intern" })).toBeAttached();
});

test("copies the email address and shows confirmation feedback", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  const copyButton = page.getByRole("button", { name: /Copy email address/i });
  await copyButton.click();
  await expect(page.getByRole("button", { name: /Email copied to clipboard/i })).toBeVisible();
});

test("renders cleanly with zero uncaught page errors and supports desktop scroll rail", async ({ page }, testInfo) => {
  const pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(err.message));
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  if (testInfo.project.name === "desktop") {
    const rail = page.getByRole("complementary", { name: "Section progress" });
    await expect(rail).toBeVisible();
    await rail.getByRole("link", { name: "Jump to Work" }).click();
    await expect(page.locator("#work")).toBeInViewport();
  }
  expect(pageErrors).toEqual([]);
});

test("matches AI assistant intents with word boundaries instead of substrings", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open portfolio guide" }).click();
  const guide = page.getByRole("region", { name: "A quick way to explore." });
  const input = guide.getByRole("textbox", { name: "Ask about Aryan’s portfolio" });
  await input.fill("Can I find Aryan on linkedin?");
  await input.press("Enter");
  await expect(guide.getByText(/email Aryan directly/i)).toBeVisible();
  await expect(guide.getByText(/Foodie \(Full-stack/i)).toHaveCount(0);
});
