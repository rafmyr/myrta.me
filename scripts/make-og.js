// Obrazy podglądu linków (Open Graph, 1200x630) w og/ i ikony strony.
// Użycie: node scripts/make-og.js   (wymaga Playwright z Chromium)
// Artykuły i ORPR: tytuł i okładka czytane z gotowej strony. Strona główna: hasło i pudełko z index.html / en.html.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SUB = `header,footer,.back,.read,main>.next,.bar,.lead,.linkrow,.meta{display:none!important}
main{width:auto!important;margin:0!important}body{overflow:hidden}
.feature{height:630px;padding:64px 72px!important;grid-template-columns:1fr 300px!important;gap:60px!important}
.feature h1{font-size:var(--t)!important;max-width:none!important}.kicker{font-size:20px!important}.cover{width:290px!important}
html:has(.labels) .feature{height:auto;padding:52px 72px 34px!important}html:has(.labels) .kicker{margin-bottom:14px}.labels{margin:0!important;padding:24px 72px!important}
body:after{content:'myrta.me';position:fixed;left:72px;bottom:40px;font:660 26px A;letter-spacing:-.04em}`;
const HOME = `header,.stats,.pack,.hint,.turn,.pitch,.hero~*{display:none!important}body{overflow:hidden}
.hero{height:630px!important;display:block!important}.intro{position:absolute!important;left:72px;top:110px;padding:0!important}
.stage{position:absolute!important;inset:0!important;height:630px!important;font-size:14.2px!important;width:auto!important;margin:0!important;border:0!important}
.box,.shadow{left:78%!important}.intro{display:block!important}.intro h1{font-size:74px!important}
.intro:after{content:'Rafał Myrta · myrta.me';display:block;margin-top:46px;font:640 28px A;letter-spacing:-.03em}`;
(async () => {
  const b = await chromium.launch(), out = path.join(ROOT, 'og'); fs.mkdirSync(out, { recursive: true });
  const jobs = [['index.html', 'start', HOME], ['en.html', 'start-en', HOME], ['orpr/index.html', 'orpr', SUB], ['orpr/en.html', 'orpr-en', SUB]];
  for (const f of fs.readdirSync(ROOT)) if (/^(en-)?art-.*\.html$/.test(f)) jobs.push([f, f.slice(0, -5), SUB]);
  await Promise.all([0, 1, 2, 3].map(async k => {
    const p = await b.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
    for (const [f, name, css] of jobs.filter((_, i) => i % 4 === k)) {
      await p.goto('file://' + path.join(ROOT, f)); await p.addStyleTag({ content: css });
      if (css === SUB) await p.evaluate(() => { const h = document.querySelector('.feature h1'); let s = 84; do { document.documentElement.style.setProperty('--t', s + 'px'); s -= 2; } while (s > 40 && h.offsetHeight > 360); });
      await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
      await p.screenshot({ path: path.join(out, name + '.png') });
    }
  }));
  const p = await b.newPage(), svg = fs.readFileSync(path.join(ROOT, 'favicon.svg'), 'utf8');
  for (const [s, f] of [[180, 'apple-touch-icon.png'], [32, 'favicon-32.tmp.png']]) {
    await p.setViewportSize({ width: s, height: s }); await p.setContent(`<body style="margin:0;background:#1b1b18">${svg.replace('<svg', `<svg width="${s}" height="${s}" style="display:block"`)}`);
    await p.screenshot({ path: path.join(ROOT, f) });
  }
  const png = fs.readFileSync(path.join(ROOT, 'favicon-32.tmp.png')), h = Buffer.alloc(22); // ICO z jednym obrazem PNG 32x32
  h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h[6] = 32; h[7] = 32; h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18);
  fs.writeFileSync(path.join(ROOT, 'favicon.ico'), Buffer.concat([h, png])); fs.unlinkSync(path.join(ROOT, 'favicon-32.tmp.png'));
  await b.close(); console.log(jobs.length + ' obrazów w og/');
})();
