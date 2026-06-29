import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath } from "url";
import { promises as fs } from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const CHROMIUM = "/nix/store/qa9cnw4v5xkxyip6mb9kxqfq1z4x2dx1-chromium-138.0.7204.100/bin/chromium";
const LAUNCH_ARGS = ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"];

const DOMAIN = process.env.REPLIT_DOMAINS?.split(",")[0];
if (!DOMAIN) throw new Error("REPLIT_DOMAINS not set");

const BASE = `https://${DOMAIN}/__mockup/preview/signup-flow`;

const SCREENS = [
  { name: "Welcome", component: "Welcome" },
  { name: "Create Account", component: "CreateAccount" },
  { name: "Personal Info", component: "PersonalInfo" },
  { name: "Interests", component: "Interests" },
  { name: "Success", component: "Success" },
];

const OUT = path.resolve(__dirname, "../../signup-flow.pdf");

async function captureScreenshots(): Promise<Buffer[]> {
  console.log("Launching browser for screenshots...");
  const browser = await puppeteer.launch({
    executablePath: CHROMIUM,
    args: LAUNCH_ARGS,
    headless: true,
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });

  const buffers: Buffer[] = [];

  for (const screen of SCREENS) {
    const url = `${BASE}/${screen.component}`;
    console.log(`  Capturing "${screen.name}" — ${url}`);
    await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });
    await new Promise(r => setTimeout(r, 900));
    const buf = await page.screenshot({ type: "png", fullPage: false });
    buffers.push(buf as Buffer);
    console.log(`  ✓ ${buf.length} bytes`);
  }

  await browser.close();
  return buffers;
}

async function buildPdf(images: Buffer[]): Promise<Buffer> {
  console.log("Building PDF...");
  const browser = await puppeteer.launch({
    executablePath: CHROMIUM,
    args: LAUNCH_ARGS,
    headless: true,
  });

  const page = await browser.newPage();
  const dataUrls = images.map(buf => `data:image/png;base64,${buf.toString("base64")}`);

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #fff; }
  .page {
    width: 390px;
    height: 844px;
    page-break-after: always;
    overflow: hidden;
  }
  .page:last-child { page-break-after: avoid; }
  img { width: 390px; height: 844px; display: block; object-fit: cover; }
</style>
</head>
<body>
${dataUrls.map(src => `<div class="page"><img src="${src}" /></div>`).join("\n")}
</body>
</html>`;

  await page.setContent(html, { waitUntil: "load" });

  const pdf = await page.pdf({
    width: "390px",
    height: "844px",
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });

  await browser.close();
  return Buffer.from(pdf);
}

async function run() {
  const screenshots = await captureScreenshots();
  const pdf = await buildPdf(screenshots);
  await fs.writeFile(OUT, pdf);
  console.log(`\n✅ PDF saved → ${OUT}`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
