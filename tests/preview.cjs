const { chromium } = require("playwright"),
  assert = require("node:assert");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ]) {
      const page = await browser.newPage({ viewport: { width, height } });
      page.on("pageerror", console.error);
      await page.goto("file://" + process.cwd() + "/docs/index.html");
      const bar = await page.locator("#handle").boundingBox();
      await page.mouse.move(bar.x + 60, bar.y + 25);
      await page.mouse.down();
      await page.mouse.move(bar.x + 40, bar.y + 25, { steps: 5 });
      await page.mouse.up();
      assert(
        (
          await page.locator("#desk").evaluate((el) => el.style.translate)
        ).startsWith("-20px"),
      );
      assert(
        await page.evaluate(() => document.body.scrollWidth <= innerWidth),
      );
      await page.click("#enter");
      await page.click("#next");
      assert.equal(await page.innerText("#name"), "Alpine lake");
      await page.click("#dock button:nth-child(2)");
      await page.fill("textarea", "Test");
      await page.click("#dock button:last-child");
      await page.click("#start");
      await page.waitForFunction(
        () => document.querySelector("output").textContent === "24:59",
        null,
        { timeout: 3500 },
      );
      await page.click("#reset");
      await page.click("#expand");
      await page.keyboard.press("Escape");
      await page.click("#scenes button:last-child");
      await page.focus("#handle");
      await page.keyboard.press("ArrowRight");
      assert(
        (
          await page.locator("#desk").evaluate((el) => el.style.translate)
        ).startsWith("20px"),
      );
      await page.click("#exit");
      await page.click("#guide");
      await page.click("#close");
      console.log(width, "passed");
    }
  } finally {
    await browser.close();
  }
})();
