export default async function run(page, ui) {
  const logs = [];
  page.on("pageerror", (e) => logs.push("PAGEERROR: " + e.message));
  await page.goto("http://localhost:5199/product?id=101", { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(1500);
  const offers = await page.locator(".fk-offer-row").count();
  const tabs = await page.locator(".pdp-tab").allInnerTexts();
  await page.locator('.pdp-tab:has-text("Reviews")').click();
  await page.waitForTimeout(400);
  const revItems = await page.locator(".fk-rev-item").count();
  await page.locator('.pdp-tab:has-text("Q&A")').click();
  await page.waitForTimeout(400);
  const qaItems = await page.locator(".fk-qa-item").count();
  await page.setViewportSize({ width: 360, height: 780 });
  await page.waitForTimeout(500);
  const overflowMini = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.setViewportSize({ width: 768, height: 900 });
  await page.waitForTimeout(400);
  const overflowTab = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.screenshot({ path: "qa-pdp-tablet.png" });
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.waitForTimeout(400);
  await page.screenshot({ path: "qa-pdp-desktop.png" });
  return { offers, tabs, revItems, qaItems, overflowMini, overflowTab, logs };
}
