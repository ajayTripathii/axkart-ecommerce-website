// Responsive QA across screen types: mini phone, phone, tablet, laptop, desktop
const sizes = [
  { name: "mini-phone-320", width: 320, height: 568 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "desktop-1600", width: 1600, height: 900 },
];
const pages = ["/", "/products", "/product", "/cart", "/login"];
const results = [];
export default async function run(page) {
  for (const p of pages) {
    for (const s of sizes) {
      await page.setViewportSize({ width: s.width, height: s.height });
      await page.goto("http://localhost:4173" + p, {
        waitUntil: "networkidle",
      });
      await page.waitForTimeout(400);
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        const bad = [];
        if (doc.scrollWidth > window.innerWidth + 1)
          bad.push(`hscroll ${doc.scrollWidth}>${window.innerWidth}`);
        return bad;
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      await page.screenshot({
        path: `qa-shots/${p.replace(/\//g, "_")}-${s.name}.png`,
        fullPage: false,
      });
      results.push({ page: p, size: s.name, overflow, errors });
    }
  }
  return results;
}
