/**
 * Downloads and prepares product/banner images for the demo seed.
 *
 * Usage: node scripts/prepare-seed-assets.mjs
 *
 * Sources: DummyJSON demo product images (https://dummyjson.com) and a
 * CC BY-SA iPhone 15 Pro vector render from Wikimedia Commons.
 * Output goes to scripts/seed-assets/ (git-ignored).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = path.join(ROOT, "scripts", "seed-assets", "source");
const OUT_DIR = path.join(ROOT, "scripts", "seed-assets");

const CDN = "https://cdn.dummyjson.com/product-images";

/** Product cutouts, one per product slug. */
const PRODUCTS = {
  "macbook-pro-14": `${CDN}/laptops/apple-macbook-pro-14-inch-space-grey/1.webp`,
  "dell-xps-13": `${CDN}/laptops/new-dell-xps-13-9300-laptop/1.webp`,
  "asus-zenbook-pro-duo": `${CDN}/laptops/asus-zenbook-pro-dual-screen-laptop/1.webp`,
  "huawei-matebook-x-pro": `${CDN}/laptops/huawei-matebook-x-pro/1.webp`,
  "lenovo-yoga-920": `${CDN}/laptops/lenovo-yoga-920/1.webp`,
  "galaxy-s10": `${CDN}/smartphones/samsung-galaxy-s10/1.webp`,
  "ipad-mini": `${CDN}/tablets/ipad-mini-2021-starlight/1.webp`,
  "galaxy-tab-s8-plus": `${CDN}/tablets/samsung-galaxy-tab-s8-plus-grey/1.webp`,
  "airpods-max": `${CDN}/mobile-accessories/apple-airpods-max-silver/1.webp`,
  "airpods-2": `${CDN}/mobile-accessories/apple-airpods/1.webp`,
  "beats-flex": `${CDN}/mobile-accessories/beats-flex-wireless-earphones/1.webp`,
  "homepod-mini": `${CDN}/mobile-accessories/apple-homepod-mini-cosmic-grey/1.webp`,
  "apple-watch-series-4": `${CDN}/mobile-accessories/apple-watch-series-4-gold/1.webp`,
  "magsafe-battery-pack": `${CDN}/mobile-accessories/apple-magsafe-battery-pack/1.webp`,
  "wireless-charging-pad": `${CDN}/mobile-accessories/apple-airpower-wireless-charger/1.webp`,
  "iphone-15-pro":
    "https://upload.wikimedia.org/wikipedia/commons/f/f5/IPhone_15_Pro_Vector.svg",
};

/** Banner compositions: which square product to feature. */
const BANNERS = {
  "banner-macbook": "macbook-pro-14",
  "banner-ipad": "ipad-mini",
  "banner-iphone": "iphone-15-pro",
};

const WHITE = "#ffffff";
const BG = "#f5f5f5";

async function download(url, dest, attempts = 3) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) return dest;
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent":
            "tech-age-seed/1.0 (demo data; contact: admin@tech-age.local)",
          Accept: "image/*,*/*;q=0.8",
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (!buf.length) throw new Error(`Empty response for ${url}`);
      fs.writeFileSync(dest, buf);
      return dest;
    } catch (err) {
      lastError = err;
      if (attempt < attempts) {
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }
  throw lastError;
}

function extFromUrl(url) {
  const clean = url.split("?")[0];
  const ext = path.extname(clean).toLowerCase();
  return ext || ".bin";
}

function roundRectShadow(width, height) {
  return Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="${Math.round(height * 0.035)}" />
        </filter>
      </defs>
      <ellipse cx="${width / 2}" cy="${height / 2}" rx="${width * 0.32}" ry="${height * 0.07}"
        fill="#111111" fill-opacity="0.16" filter="url(#blur)" />
    </svg>`
  );
}

function spotlight(width, height) {
  return Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="spot" cx="72%" cy="46%" r="62%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="70%" stop-color="${BG}" />
          <stop offset="100%" stop-color="${BG}" />
        </radialGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#spot)" />
    </svg>`
  );
}

/** Replace the iPhone vector's plain dark screen with a colourful wallpaper. */
function wallpaperIphoneSvg(svg) {
  const gradient = `<linearGradient id="seedScreen" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#5b2be0"/>
    <stop offset="0.45" stop-color="#0a84ff"/>
    <stop offset="0.75" stop-color="#ff375f"/>
    <stop offset="1" stop-color="#ffb340"/>
  </linearGradient>`;
  let out = svg.replace("</defs>", `${gradient}</defs>`);
  out = out.replace(
    "fill:#333333;fill-opacity:1;stroke:none;stroke-width:0.827846",
    "fill:url(#seedScreen);fill-opacity:1;stroke:none;stroke-width:0.827846"
  );
  return out;
}

async function makeProductImage(slug, sourceFile) {
  const isSvg = sourceFile.toLowerCase().endsWith(".svg");
  let input = sourceFile;
  if (isSvg) {
    const svg = wallpaperIphoneSvg(fs.readFileSync(sourceFile, "utf8"));
    input = await sharp(Buffer.from(svg), { density: 600 }).png().toBuffer();
  }

  const cutout = await sharp(input)
    .resize(900, 900, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  // Card image: square, white background, subtle breathing room.
  await sharp(cutout)
    .resize(860, 860, { fit: "contain", background: WHITE })
    .extend({ top: 70, bottom: 70, left: 70, right: 70, background: WHITE })
    .flatten({ background: WHITE })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, `${slug}.png`));

  return cutout;
}

async function makeBannerImage(bannerSlug, cutout) {
  const W = 1600;
  const H = 1000;

  // Trim the transparent padding so the product fills the banner nicely.
  const trimmed = await sharp(cutout).trim().png().toBuffer();
  const meta = await sharp(trimmed).metadata();
  const ratio = meta.width / meta.height;
  const targetHeight = ratio > 1.5 ? 540 : ratio < 0.9 ? 840 : 680;
  const targetWidth = Math.round(targetHeight * ratio);
  const left = Math.round(W * 0.7 - targetWidth / 2);
  const top = Math.round((H - targetHeight) / 2);

  const product = await sharp(trimmed)
    .resize(targetWidth, targetHeight, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const shadowW = Math.round(targetWidth * 0.8);
  const shadowH = Math.round(targetHeight * 0.35);
  const shadow = await sharp(roundRectShadow(shadowW, shadowH))
    .png()
    .toBuffer();

  await sharp(spotlight(W, H))
    .composite([
      {
        input: shadow,
        left: Math.round(left + (targetWidth - shadowW) / 2),
        top: Math.round(top + targetHeight - shadowH * 0.55),
      },
      { input: product, left, top },
    ])
    .flatten({ background: BG })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, `${bannerSlug}.png`));
}

async function main() {
  fs.mkdirSync(SRC_DIR, { recursive: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Local copy takes precedence (useful when Wikimedia rate-limits downloads).
  const localIphone = path.join(SRC_DIR, "iphone-15-pro.svg");
  if (!fs.existsSync(localIphone)) {
    const temp = path.join(
      process.env.TEMP || "",
      "opencode",
      "seed-preview",
      "wiki-iphone15pro.svg"
    );
    if (fs.existsSync(temp)) {
      fs.copyFileSync(temp, localIphone);
      console.log("Using local iPhone 15 Pro vector from temp previews");
    }
  }

  const cutouts = {};
  for (const [slug, url] of Object.entries(PRODUCTS)) {
    const localFile = path.join(SRC_DIR, `iphone-15-pro.svg`);
    const sourceFile =
      slug === "iphone-15-pro" && fs.existsSync(localFile)
        ? localFile
        : path.join(SRC_DIR, `${slug}${extFromUrl(url)}`);

    if (sourceFile !== localFile || slug !== "iphone-15-pro") {
      await download(url, sourceFile);
    }

    const meta = await sharp(sourceFile, { density: 300 }).metadata();
    console.log(
      `source ${slug}: ${meta.width}x${meta.height} ${meta.format ?? ""}`.trim()
    );
    cutouts[slug] = await makeProductImage(slug, sourceFile);
    console.log(`prepared ${slug}.png`);
  }

  for (const [bannerSlug, productSlug] of Object.entries(BANNERS)) {
    await makeBannerImage(bannerSlug, cutouts[productSlug]);
    console.log(`prepared ${bannerSlug}.png`);
  }

  console.log("\nDone. Assets are in scripts/seed-assets/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
