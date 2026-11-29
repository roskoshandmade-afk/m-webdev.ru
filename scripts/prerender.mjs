import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const PORT = 4173;

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let filePath = path.join(DIST_DIR, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST_DIR, 'index.html');
      }
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end('Not found');
        } else {
          const ext = path.extname(filePath);
          let contentType = 'text/html';
          if (ext === '.js') contentType = 'application/javascript';
          else if (ext === '.css') contentType = 'text/css';
          else if (ext === '.svg') contentType = 'image/svg+xml';
          else if (ext === '.ico') contentType = 'image/x-icon';
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(data);
        }
      });
    });
    server.listen(PORT, '127.0.0.1', () => {
      resolve(server);
    });
  });
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('Dist directory not found. Run npm run build first.');
    process.exit(1);
  }

  const server = await startStaticServer();
  console.log(`Prerender server running at http://127.0.0.1:${PORT}`);

  const chromePath = process.env.CHROME_PATH || '/usr/bin/google-chrome';
  console.log(`Launching browser from: ${chromePath}`);

  let browser;
  try {
    browser = await chromium.launch({
      executablePath: chromePath,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--headless=new'],
    });
  } catch (err) {
    console.error('Failed to launch browser:', err);
    server.close();
    process.exit(1);
  }

  const page = await browser.newPage();

  // Block external requests (so we don't hit external APIs or Yandex Metrica during build)
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.includes('mc.yandex.ru') || url.includes('google-analytics.com') || url.includes('fonts.googleapis.com')) {
      route.abort();
    } else {
      route.continue();
    }
  });

  try {
    await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle' });

    // Wait for #root to render content (> 100 chars)
    await page.waitForFunction(
      () => {
        const root = document.getElementById('root');
        return root && root.innerText && root.innerText.trim().length > 100;
      },
      { timeout: 15000 }
    );

    // Remove any dynamically injected yandex metrica scripts
    await page.evaluate(() => {
      document.querySelectorAll('script[src*="mc.yandex.ru"]').forEach((el) => el.remove());
    });

    const html = await page.content();
    const finalHtml = '<!doctype html>\n' + documentElementOuterHTML(html);

    const indexPath = path.join(DIST_DIR, 'index.html');
    fs.writeFileSync(indexPath, finalHtml, 'utf-8');
    console.log('Successfully prerendered and updated dist/index.html');
  } catch (err) {
    console.error('Prerender error:', err);
  } finally {
    await browser.close();
    server.close();
  }
}

function documentElementOuterHTML(htmlContent) {
  // Extract content inside <html>...</html> or return full content if parse fails
  const match = htmlContent.match(/<html[\s\S]*?>([\s\S]*?)<\/html>/i);
  if (match) {
    return htmlContent;
  }
  return htmlContent;
}

main();
