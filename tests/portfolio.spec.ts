import { test, expect } from "@playwright/test";

test.describe("Portfolio — Hero & Navigation (desktop)", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("loads and shows correct title/heading", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Md Nasir Khan/);
    await expect(page.getByRole("heading", { name: /Md Nasir Khan/i })).toBeVisible();
    await expect(
      page.getByText(/Full Stack & AI Application Developer/i)
    ).toBeVisible();
  });

  test("navbar does not overlap section headings when scrolled manually", async ({ page }) => {
    await page.goto("/");

    // Get navbar bottom position (fixed nav is always at top)
    const nav = page.locator("nav").first();
    const navBox = await nav.boundingBox();
    expect(navBox).not.toBeNull();

    // Scroll to each section heading and verify no overlap with navbar
    const headings = [
      'h2:has-text("About Me")',
      'h2:has-text("Experience")',
      'h2:has-text("Technical Skills")',
      'h2:has-text("Featured Projects")',
      'h2:has-text("Let\'s Connect")',
    ];

    for (const selector of headings) {
      const heading = page.locator(selector).first();
      await heading.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400); // let scroll settle

      const navBox2 = await nav.boundingBox();
      const navBottom2 = navBox2!.y + navBox2!.height;

      const box = await heading.boundingBox();
      expect(box).not.toBeNull();
      // Heading top edge must be at or below navbar bottom (no overlap)
      expect(box!.y).toBeGreaterThanOrEqual(navBottom2 - 1);
    }
  });

  test("renders all main sections", async ({ page }) => {
    await page.goto("/");
    for (const id of ["about", "experience", "skills", "projects", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  });

  test("navigation links scroll to sections", async ({ page }) => {
    await page.goto("/");
    const aboutLink = page.getByRole("link", { name: /^About$/ });
    await aboutLink.click();
    await expect(page.locator("#about")).toBeVisible();
    await page.waitForURL(/#about/);
  });

  test("hero resume download link is present", async ({ page }) => {
    await page.goto("/");
    const download = page.getByRole("link", { name: /^Download Résumé$/ });
    await expect(download).toBeVisible();
    await expect(download).toHaveAttribute("href", /Resume_Nasir_Khan_v2\.pdf/);
  });

  test("dark mode toggle switches theme class", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);
    const toggle = page.getByRole("button", { name: /Toggle dark mode/i }).first();
    await toggle.click();
    await expect(html).toHaveClass(/dark/);
    await toggle.click();
    await expect(html).not.toHaveClass(/dark/);
  });

  test("mobile menu opens and closes", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const menuBtn = page.getByRole("button", { name: /Toggle navigation menu/i });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.getByRole("link", { name: /^Projects$/ })).toBeVisible();
    await menuBtn.click();
    await expect(page.getByRole("link", { name: /^Projects$/ })).toBeHidden();
  });
});

test.describe("Portfolio — Experience", () => {
  test("shows Growth Loops, Freelance, and Cognizant roles", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Full Stack Engineer/i }).first()
    ).toBeVisible();
    await expect(page.locator("#experience").getByText(/Growth Loops Technology/i)).toBeVisible();
    await expect(page.getByText(/Freelance Full Stack Developer/i)).toBeVisible();
    await expect(page.getByText(/Independent \/ Local Clients/i)).toBeVisible();
    await expect(page.locator("#experience").getByText(/Cognizant Technology Solutions/i)).toBeVisible();
    await expect(page.getByText(/Junior Software Engineer/i)).toBeVisible();
  });

  test("shows corrected date ranges", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText(/Sep 2025 – Nov 2026/i)).toBeVisible();
    await expect(page.getByText(/Apr 2024 – Sep 2025/i)).toBeVisible();
    await expect(page.getByText(/Dec 2021 – Apr 2024/i).first()).toBeVisible();
  });
});

test.describe("Portfolio — Skills & Projects", () => {
  test("shows AI & GenAI skill group", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.locator("#skills").getByRole("heading", { name: "AI & GenAI" })
    ).toBeVisible();
    await expect(page.locator("#skills").getByText(/LangChain/i)).toBeVisible();
    await expect(page.locator("#skills").getByText(/RAG/i)).toBeVisible();
    await expect(page.locator("#skills").getByText(/Pinecone/i)).toBeVisible();
  });

  test("renders project cards with technologies and links", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Whiteboard Wingman/i })).toBeVisible();
    await expect(page.locator("#projects").getByText(/Spring AI/i)).toBeVisible();
    await expect(page.locator("#projects").getByRole("link", { name: /Code/ }).first()).toBeVisible();
    await expect(page.locator("#projects").getByRole("link", { name: /Live Demo/i }).first()).toBeVisible();
  });

  test("external links open in new tab", async ({ page }) => {
    await page.goto("/");
    const githubLink = page.locator("#projects").getByRole("link", { name: /Code/ }).first();
    await expect(githubLink).toHaveAttribute("target", "_blank");
    await expect(githubLink).toHaveAttribute("rel", /noopener/);
  });
});

test.describe("Portfolio — Contact", () => {
  test("shows contact methods and resume download", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText(/mnkkhan77@gmail.com/i)).toBeVisible();
    await expect(page.getByText(/\+91 82106 69402/i)).toBeVisible();
    await expect(page.getByText(/@mnkkhan77/i)).toBeVisible();
    await expect(page.getByText(/in\/mnkkhan77/i)).toBeVisible();
  });
});

test.describe("Portfolio — Mobile responsiveness", () => {
  test("renders hero and hamburger on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Md Nasir Khan/i })).toBeVisible();
    const menuBtn = page.getByRole("button", { name: /Toggle navigation menu/i });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.getByRole("link", { name: /^Contact$/ })).toBeVisible();
  });
});

test.describe("Portfolio — Contact form", () => {
  test("contact form present with Name, Email, Message fields and submit button", async ({ page }) => {
    await page.goto("/");
    const form = page.locator("form").first();
    await expect(form).toBeVisible();
    await expect(form.getByLabel(/Name/i)).toBeVisible();
    await expect(form.getByLabel(/Email/i)).toBeVisible();
    await expect(form.getByLabel(/Message/i)).toBeVisible();
    await expect(form.getByRole("button", { name: /Send Message/i })).toBeVisible();
  });
});

test.describe("Portfolio — Testimonials", () => {
  test("renders testimonials section with heading and at least one testimonial card", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /What people say/i })).toBeVisible();
    const cards = page.locator("#testimonials .card");
    await expect(cards).toHaveCount(3);
    await expect(cards.first()).toBeVisible();
  });
});

test.describe("Portfolio — Project cards", () => {
  test("all project cards render with title, technologies, Code link, and Live Demo link when a demo exists", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator("#projects .card");
    await expect(cards).toHaveCount(6);
    const count = await cards.count();
    let liveDemoCount = 0;
    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      await expect(card.getByRole("heading", { level: 3 })).toBeVisible();
      // Every card lists at least one technology badge
      await expect(card.locator("span.border").first()).toBeVisible();
      // Every card links to its source code
      const codeLink = card.getByRole("link", { name: /^Code$/ });
      await expect(codeLink).toBeVisible();
      await expect(codeLink).toHaveAttribute("href", /^https?:\/\//);
      // Cards that have a demo expose a Live Demo link
      const demoLink = card.getByRole("link", { name: /^Live Demo$/ });
      if ((await demoLink.count()) > 0) {
        await expect(demoLink.first()).toBeVisible();
        await expect(demoLink.first()).toHaveAttribute("href", /^https?:\/\//);
        liveDemoCount++;
      }
    }
    // Code Tracker, Job Portal and Movie App each expose a live demo
    expect(liveDemoCount).toBe(3);
  });
});

test.describe("Portfolio — Hero image", () => {
  test("profile image loads from /assets/profile.png", async ({ page }) => {
    await page.goto("/");
    const img = page.locator('img[alt="Md Nasir Khan"]').first();
    await expect(img).toBeVisible();
    await expect(img).toHaveAttribute("src", "/assets/profile.png");
    const naturalWidth = await img.evaluate((el) => (el as HTMLImageElement).naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);
  });
});

test.describe("Portfolio — Skip to content", () => {
  test("skip-to-content link exists, points to contact, and is focusable", async ({ page }) => {
    await page.goto("/");
    const skip = page.getByRole("link", { name: /Skip to content/i });
    await expect(skip).toHaveAttribute("href", "#contact");
    await skip.focus();
    await expect(skip).toBeFocused();
  });
});

test.describe("Portfolio — Print styles", () => {
  test("page defines a print media query", async ({ page }) => {
    await page.goto("/");
    const hasPrintMedia = await page.evaluate(() => {
      try {
        return Array.from(document.styleSheets).some((sheet) => {
          try {
            return Array.from(sheet.cssRules || []).some(
              (rule) =>
                rule instanceof CSSMediaRule &&
                rule.media !== null &&
                rule.media.mediaText.includes("print"),
            );
          } catch {
            return false;
          }
        });
      } catch {
        return false;
      }
    });
    expect(hasPrintMedia).toBe(true);
  });
});
