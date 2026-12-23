// node shots.js <날짜 폴더>: 덱 카드마다 post/NN.jpg 한 장 (휴대폰에서 읽기 좋은 480px 폭, 2배 해상도)
const { chromium } = require("playwright"), path = require("path"), fs = require("fs"), { pathToFileURL } = require("url");
const out = path.resolve(process.argv[2]), fonts = path.join(__dirname, "fonts");
const face = (fam, file, w, range) => `@font-face{font-family:"${fam}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fonts, file)).toString("base64")})${range}}`;
const KO = ";unicode-range:U+1100-11FF,U+3000-303F,U+3130-318F,U+AC00-D7A3,U+FF00-FFEF", LA = ";unicode-range:U+0000-00FF,U+2013,U+2014,U+2605";
const css = [["Black Han Sans", "black-han-sans", 400], ...[400, 600, 700].map(w => ["IBM Plex Sans KR", "ibm-plex-sans-kr", w])]
  .map(([f, s, w]) => face(f, `${s}-korean-${w}-normal.woff2`, w, KO) + face(f, `${s}-latin-${w}-normal.woff2`, w, LA)).join("");
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 512, height: 900 }, deviceScaleFactor: 2, colorScheme: "light" });
  await p.route(/^https?:/, r => r.abort());
  await p.goto(pathToFileURL(path.join(out, "index.html")).href);
  await p.addStyleTag({ content: css + "article{border-radius:0!important;margin:0 0 24px!important}table{margin:0 10px;width:calc(100% - 20px)!important}thead th:nth-child(2){width:46px!important}thead .l{padding-left:4px!important}" });
  await p.evaluate(async () => { await Promise.all([...document.images].map(i => i.decode())); await document.fonts.ready; });
  const cards = await p.$$("article");
  for (let i = 0; i < cards.length; i++) await cards[i].screenshot({ path: path.join(out, "post", String(i + 1).padStart(2, "0") + ".jpg"), type: "jpeg", quality: 88 });
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
