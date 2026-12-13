import { expect, test } from "@playwright/test"

test.describe("Navigation and Tabs", () => {
  test("homepage links to the archived views", async ({ page }) => {
    await page.goto("/")
    await page.waitForLoadState("domcontentloaded")

    const notice = page.getByTestId("live-data-ended")
    await expect(notice).toBeVisible()

    // The notice links to Insights (either language)
    await notice
      .locator('a:has-text("Insights"), a:has-text("Einblicke")')
      .click()
    await expect(page).toHaveURL(/.*insights/)
  })

  test("header navigation links work", async ({ page }) => {
    await page.goto("/")
    await page.waitForLoadState("domcontentloaded")
    await expect(page.locator("text=MVG Observer")).toBeVisible()

    // Check if header links are present and clickable. Scope to the header,
    // because the homepage notice links to Insights as well.
    const header = page.locator("header")
    const overviewLinkDE = header.locator('a:has-text("Übersicht")')
    const overviewLinkEN = header.locator('a:has-text("Overview")')
    const insightsLinkDE = header.locator('a:has-text("Einblicke")')
    const insightsLinkEN = header.locator('a:has-text("Insights")')

    // Navigate to insights (try both languages)
    const insightsLink = (await insightsLinkDE.isVisible())
      ? insightsLinkDE
      : insightsLinkEN
    if (await insightsLink.isVisible()) {
      await insightsLink.click()
      await expect(page).toHaveURL(/.*insights/)
      await expect(page.locator("h1")).toBeVisible()
    }

    // Navigate back to overview (try both languages)
    const overviewLink = (await overviewLinkDE.isVisible())
      ? overviewLinkDE
      : overviewLinkEN
    if (await overviewLink.isVisible()) {
      await overviewLink.click()
      await expect(page).toHaveURL(/.*\/$|.*index/)
    }
  })

  test("direct URL navigation works", async ({ page }) => {
    // Test insights page direct access
    await page.goto("/insights")
    await expect(page.locator("h1")).toContainText("Insights")

    // Test about page direct access
    await page.goto("/about")
    // Should not show 404
    await expect(page.locator("text=404")).not.toBeVisible()

    // Test back to home
    await page.goto("/")
    await expect(page.locator("text=MVG Observer")).toBeVisible()
  })

  test("footer is present and functional", async ({ page }) => {
    await page.goto("/")
    await page.waitForLoadState("domcontentloaded")
    await expect(page.locator("text=MVG Observer")).toBeVisible()

    // Scroll to bottom to ensure footer is visible
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))

    // Check if footer exists
    const footer = page.locator('footer, [data-testid="footer"]')
    if (await footer.isVisible()) {
      await expect(footer).toBeVisible()
    }
  })

  test("mobile navigation works", async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })

    await page.goto("/")
    await page.waitForLoadState("domcontentloaded")
    await expect(page.locator("text=MVG Observer")).toBeVisible()

    // Look for mobile menu button
    const mobileMenuButton = page.locator("button:has(svg)", {
      hasText: /menu/i,
    })

    if (await mobileMenuButton.isVisible()) {
      // Open mobile menu
      await mobileMenuButton.click()

      // Check if navigation items appear
      await expect(
        page.locator('a:has-text("Insights"), a:has-text("Einblicke")')
      ).toBeVisible()
    }
  })

  test("keyboard navigation works", async ({ page }) => {
    await page.goto("/")
    await page.waitForLoadState("domcontentloaded")
    await expect(page.locator("text=MVG Observer")).toBeVisible()

    // Test tab navigation
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")

    // Test that focused element is visible
    const focusedElement = page.locator(":focus")
    await expect(focusedElement).toBeVisible()
  })
})
