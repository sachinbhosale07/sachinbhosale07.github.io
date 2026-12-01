// Renders resume/resume.html to public/Sachin-Bhosale-Resume.pdf.
// Usage: node resume/build-pdf.js (Playwright Chromium or installed Chrome)
const path = require("path");
const { existsSync } = require("fs");
const { pathToFileURL } = require("url");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch(
    existsSync(chromium.executablePath()) ? {} : { channel: "chrome" },
  );
  const page = await browser.newPage();
  await page.goto(pathToFileURL(path.join(__dirname, "resume.html")).href);
  await page.pdf({
    path: path.join(__dirname, "..", "public", "Sachin-Bhosale-Resume.pdf"),
    format: "A4",
    preferCSSPageSize: true,
    printBackground: false,
  });
  await browser.close();
})();
