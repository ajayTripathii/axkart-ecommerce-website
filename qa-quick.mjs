export default async function run(page) {
  await page.goto("http://localhost:4173/", { waitUntil: "domcontentloaded" });
  await page
    .waitForFunction(
      () => document.getElementById("root").children.length > 0,
      null,
      { timeout: 20000 },
    )
    .catch(() => {});
  page.on("pageerror", (e) => console.log("PAGEERROR:", String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") console.log("CONSOLE:", m.text());
  });
  return await page.evaluate(() => ({
    root: document.getElementById("root").children.length,
    text: document.body.innerText.slice(0, 150),
    jsErr: window.__err || null,
  }));
}
