// Erzeugt pdf/<id>.pdf für alle analogen Werkzeuge aus lib/tools.js.
// Aufruf im Repo-Ordner: node scripts/make-pdfs.js   (braucht Playwright)
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs"), vm = require("vm");
const root = path.resolve(__dirname, "..");
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, "lib/tools.js"), "utf8"), ctx);
const tools = ctx.window.TOOLBOX.tools.filter(t => t.art === "analog" && !t.vorlage);
(async () => {
  fs.mkdirSync(path.join(root, "pdf"), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const t of tools) {
    await page.goto("file://" + path.join(root, "scripts/pdf-vorlage.html") + "?id=" + t.id);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    await page.pdf({ path: path.join(root, "pdf", t.id + ".pdf"), format: "A4", printBackground: true });
    console.log("pdf/" + t.id + ".pdf");
  }
  await browser.close();
})();
