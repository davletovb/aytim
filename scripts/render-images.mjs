// Renders the link-preview image and app icons in dist/ from the existing artwork.
// Re-run after changing the mark, the Bright palette or the journey art. It needs
// Playwright, which is not a project dependency:
//   npm install --no-save playwright && npx playwright install chromium
//   node scripts/render-images.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const dist = new URL('../dist/', import.meta.url);
const read = name => readFileSync(new URL(name, dist));
const dataUrl = (name, type) => `data:${type};base64,${read(name).toString('base64')}`;
const fonts = ['latin', 'latin-ext', 'cyrillic'].map(subset =>
  `@font-face { font-family: Nunito; font-weight: 200 1000; src: url(${dataUrl(`fonts/nunito-${subset}.woff2`, 'font/woff2')}) format("woff2"); }`).join('\n');

// The Bright mark's figure, from mark-bright.svg, centered on a 44-unit square.
const figure = scale => `<g transform="translate(22 22) scale(${scale}) translate(-21.75 -17)">
  <path d="M21.8 20.3c-2.4-3.8-4-6.8-7.3-6.8a6.5 6.5 0 1 0 0 13c3.3 0 5-3.4 7.3-6.8 2.4-3.4 4.2-6.2 7.7-6.2a6.5 6.5 0 1 1 0 13c-2.5 0-4.4-1.6-6-3.7"
    fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="33" cy="9.5" r="1.9" fill="#ffffff"/></g>`;
// Full-bleed squares: the platform rounds or masks them (iOS home screen, Android adaptive icons).
// The maskable one keeps the figure inside the central safe zone.
const square = scale => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><rect width="44" height="44" fill="#6bce22"/>${figure(scale)}</svg>`;

const pages = [
  { file: 'icon-192.png', size: [192, 192], html: `<img src="${dataUrl('mark-bright.svg', 'image/svg+xml')}" style="width:192px;height:192px">`, transparent: true },
  { file: 'icon-512.png', size: [512, 512], html: `<img src="${dataUrl('mark-bright.svg', 'image/svg+xml')}" style="width:512px;height:512px">`, transparent: true },
  { file: 'icon-maskable-512.png', size: [512, 512], html: square(0.8).replace('<svg ', '<svg width="512" height="512" ') },
  { file: 'apple-touch-icon.png', size: [180, 180], html: square(1).replace('<svg ', '<svg width="180" height="180" ') },
  {
    file: 'og-image.jpg', size: [1200, 630], html: `<style>${fonts}
      body { margin: 0; background: #ffffff; font-family: Nunito, sans-serif; }
      .hero { position: absolute; inset: 36px; display: grid; grid-template-columns: 47fr 53fr; overflow: hidden;
        border: 3px solid #88d1ff; border-radius: 34px; background: #e1f3ff; }
      .copy { display: grid; align-content: center; gap: 26px; padding: 0 0 0 64px; position: relative; z-index: 1; }
      .brand { display: flex; align-items: center; gap: 18px; font-size: 50px; font-weight: 900; color: #6bce22; letter-spacing: -.01em; }
      .brand img { width: 76px; height: 76px; }
      h1 { margin: 0; font-size: 66px; line-height: 1.05; font-weight: 900; letter-spacing: -.035em; color: #3c3c3c; }
      h1 span { display: block; color: #409000; }
      p { margin: 0; font-size: 27px; line-height: 1.35; font-weight: 750; color: #686868; }
      .art { position: relative; }
      .art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 65% center;
        filter: saturate(1.55) brightness(1.04) contrast(1.04); mask-image: linear-gradient(to right, transparent, black 24%); }
    </style>
    <div class="hero">
      <div class="copy">
        <div class="brand"><img src="${dataUrl('mark-bright.svg', 'image/svg+xml')}" alt="">Aytim</div>
        <h1>Familiar roots.<span>New horizons.</span></h1>
        <p>Uzbek, English, Russian, Arabic,<br>Turkish and German</p>
      </div>
      <div class="art"><img src="${dataUrl('journey-en.svg', 'image/svg+xml')}" alt=""></div>
    </div>`
  }
];

const browser = await chromium.launch();
for (const { file, size: [width, height], html, transparent } of pages) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(`<!doctype html><html><body style="margin:0">${html}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  const image = file.endsWith('.jpg') ? { type: 'jpeg', quality: 88 } : { omitBackground: Boolean(transparent) };
  writeFileSync(new URL(file, dist), await page.screenshot(image));
  await page.close();
  console.log('wrote dist/' + file);
}
await browser.close();
