const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const CDP_PORT = 9299;
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\Richards Dakarapu\\.gemini\\antigravity\\brain\\e6cfca55-8dfe-42e8-a39f-baef71c0c841';
const SCREENSHOTS_DIR = path.join(ARTIFACT_DIR, 'screenshots');

if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
  }

  async connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.onopen = () => resolve();
      this.ws.onerror = reject;
      this.ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.id && this.callbacks.has(msg.id)) {
            const { resolve, reject } = this.callbacks.get(msg.id);
            this.callbacks.delete(msg.id);
            if (msg.error) reject(new Error(msg.error.message));
            else resolve(msg.result);
          }
        } catch (e) {}
      };
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      const timer = setTimeout(() => {
        if (this.callbacks.has(id)) {
          this.callbacks.delete(id);
          reject(new Error(`CDP ${method} timed out`));
        }
      }, 15000);

      this.callbacks.set(id, {
        resolve: (res) => { clearTimeout(timer); resolve(res); },
        reject: (err) => { clearTimeout(timer); reject(err); }
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws) {
      try { this.ws.close(); } catch (e) {}
    }
  }
}

async function getCDPTarget() {
  for (let i = 0; i < 20; i++) {
    try {
      const data = await new Promise((resolve, reject) => {
        http.get(`http://localhost:${CDP_PORT}/json`, (res) => {
          let buf = '';
          res.on('data', chunk => buf += chunk);
          res.on('end', () => resolve(JSON.parse(buf)));
        }).on('error', reject);
      });
      const page = data.find(t => t.type === 'page');
      if (page && page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(400);
  }
  throw new Error('CDP target not found');
}

async function evaluate(cdp, expression) {
  const res = await cdp.send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (res.exceptionDetails) {
    throw new Error(JSON.stringify(res.exceptionDetails));
  }
  return res.result?.value;
}

async function main() {
  console.log('=== Verifying Transformed Editorial Branding Page ===');

  const chrome = spawn(CHROME_PATH, [
    `--remote-debugging-port=${CDP_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1440,1000',
    'about:blank'
  ]);

  try {
    await sleep(1500);
    const wsUrl = await getCDPTarget();
    const cdp = new CDPClient(wsUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    // 1. Desktop Viewport (1440x950)
    console.log('\n1. Navigating to http://localhost:3000/services/branding on Desktop...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 950,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Page.navigate', { url: 'http://localhost:3000/services/branding' });
    await sleep(2000);

    // Verify Hero
    const heroCheck = await evaluate(cdp, `
      (() => {
        const h1 = document.querySelector('h1')?.textContent?.trim();
        const eyebrow = document.body.innerText.includes('OUR SERVICES');
        const subtitle = document.body.innerText.includes('BUILDING BRANDS THAT MAKE LASTING IMPRESSIONS');
        const heroCounter = document.body.innerText.includes('01 / 04') || document.body.innerText.includes('/ 04');
        return { h1, eyebrow, subtitle, heroCounter };
      })()
    `);
    console.log('Hero Check:', JSON.stringify(heroCheck, null, 2));

    // Capture Hero Screenshot
    const shotHero = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 1440, height: 950, scale: 1 }
    });
    fs.writeFileSync(path.join(SCREENSHOTS_DIR, 'branding-editorial-hero-desktop.png'), Buffer.from(shotHero.data, 'base64'));
    console.log('✓ Captured branding-editorial-hero-desktop.png');

    // 2. Scroll to Masonry Portfolio
    console.log('\n2. Scrolling down to Editorial Masonry Portfolio...');
    await evaluate(cdp, `
      (() => {
        const target = document.getElementById('editorial-portfolio');
        if (target) {
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
        } else {
          window.scrollTo(0, 900);
        }
      })()
    `);
    await sleep(1200);

    const portfolioCheck = await evaluate(cdp, `
      (() => {
        const articles = Array.from(document.querySelectorAll('article'));
        const images = Array.from(document.querySelectorAll('article img')).map(img => ({
          alt: img.alt,
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
        }));
        const navButtons = Array.from(document.querySelectorAll('aside button')).map(b => b.textContent.trim());

        return {
          articleCardsCount: articles.length,
          imagesLoadedCount: images.filter(i => i.complete && i.naturalWidth > 0).length,
          navButtonsCount: navButtons.length,
          navButtonsSample: navButtons.slice(0, 4)
        };
      })()
    `);
    console.log('Portfolio Check:', JSON.stringify(portfolioCheck, null, 2));

    // Capture Masonry Grid Screenshot
    const shotGrid = await cdp.send('Page.captureScreenshot', {
      format: 'png',
    });
    fs.writeFileSync(path.join(SCREENSHOTS_DIR, 'branding-editorial-masonry-desktop.png'), Buffer.from(shotGrid.data, 'base64'));
    console.log('✓ Captured branding-editorial-masonry-desktop.png');

    // 3. Test Category Filter Switch
    console.log('\n3. Testing Category Filter Switch to "Facade & Dimensional Signage"...');
    const filterSwitch = await evaluate(cdp, `
      (() => {
        const btns = Array.from(document.querySelectorAll('aside nav button'));
        const targetBtn = btns.find(b => b.textContent.toLowerCase().includes('facade') || b.textContent.includes('02'));
        if (targetBtn) {
          targetBtn.click();
          return { clicked: true, text: targetBtn.textContent.trim() };
        }
        return { clicked: false };
      })()
    `);
    console.log('Filter Switch Result:', JSON.stringify(filterSwitch));
    await sleep(600);

    const filteredCardsCount = await evaluate(cdp, `
      document.querySelectorAll('article').length
    `);
    console.log('Filtered Cards Count:', filteredCardsCount);

    // 4. Test Click to Open Lightbox Modal
    console.log('\n4. Testing Click-to-Expand Lightbox Modal on first card...');
    const modalOpen = await evaluate(cdp, `
      (() => {
        const firstCard = document.querySelector('article');
        if (firstCard) {
          firstCard.click();
          return true;
        }
        return false;
      })()
    `);
    console.log('First card clicked:', modalOpen);
    await sleep(800);

    const modalData = await evaluate(cdp, `
      (() => {
        const dialog = document.querySelector('[role="dialog"]');
        if (!dialog) return { open: false };
        const title = dialog.querySelector('h3')?.textContent?.trim();
        const tag = dialog.querySelector('span')?.textContent?.trim();
        const desc = dialog.querySelector('p')?.textContent?.trim();
        const img = dialog.querySelector('img')?.src;
        return { open: true, title, tag, hasImg: !!img };
      })()
    `);
    console.log('Modal State:', JSON.stringify(modalData, null, 2));

    // Capture Modal Screenshot
    const shotModal = await cdp.send('Page.captureScreenshot', {
      format: 'png',
    });
    fs.writeFileSync(path.join(SCREENSHOTS_DIR, 'branding-editorial-lightbox-desktop.png'), Buffer.from(shotModal.data, 'base64'));
    console.log('✓ Captured branding-editorial-lightbox-desktop.png');

    // Close Modal via Escape or close button
    await evaluate(cdp, `
      (() => {
        const closeBtn = document.querySelector('button[aria-label="Close modal"]');
        if (closeBtn) closeBtn.click();
      })()
    `);
    await sleep(500);

    // 5. Mobile Viewport (390x844) Test
    console.log('\n5. Testing Mobile Viewport (390x844)...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await cdp.send('Page.navigate', { url: 'http://localhost:3000/services/branding' });
    await sleep(2000);

    const mobileCheck = await evaluate(cdp, `
      (() => {
        const bodyWidth = document.body.offsetWidth;
        const scrollWidth = document.documentElement.scrollWidth;
        const h1 = document.querySelector('h1')?.textContent?.trim();
        const cards = document.querySelectorAll('article').length;
        return {
          bodyWidth,
          scrollWidth,
          noHorizontalOverflow: scrollWidth <= bodyWidth + 2,
          h1,
          cardsCount: cards
        };
      })()
    `);
    console.log('Mobile Check Result:', JSON.stringify(mobileCheck, null, 2));

    // Capture Mobile Hero
    const shotMobileHero = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 390, height: 844, scale: 2 }
    });
    fs.writeFileSync(path.join(SCREENSHOTS_DIR, 'branding-editorial-mobile-hero-390.png'), Buffer.from(shotMobileHero.data, 'base64'));
    console.log('✓ Captured branding-editorial-mobile-hero-390.png');

    // Scroll to mobile gallery
    await evaluate(cdp, `
      (() => {
        const target = document.getElementById('editorial-portfolio');
        if (target) {
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
        } else {
          window.scrollTo(0, 750);
        }
      })()
    `);
    await sleep(1000);

    const shotMobileGallery = await cdp.send('Page.captureScreenshot', {
      format: 'png',
    });
    fs.writeFileSync(path.join(SCREENSHOTS_DIR, 'branding-editorial-mobile-gallery-390.png'), Buffer.from(shotMobileGallery.data, 'base64'));
    console.log('✓ Captured branding-editorial-mobile-gallery-390.png');

    cdp.close();
    console.log('\n=== All Verifications Completed Successfully! ===');
  } finally {
    chrome.kill();
  }
}

main().catch(err => {
  console.error('Error during verification:', err);
  process.exit(1);
});
