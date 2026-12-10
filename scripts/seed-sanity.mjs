/**
 * Seeds the Sanity `production` dataset with a demo catalog.
 *
 * 1. Put a Sanity API token with Editor permissions in .env.local:
 *      SANITY_API_TOKEN=sk...
 * 2. Make sure the demo images exist:
 *      node scripts/prepare-seed-assets.mjs
 * 3. Run:
 *      node scripts/seed-sanity.mjs
 *
 * Re-running is safe: documents use deterministic IDs and uploaded images are
 * cached in scripts/.seed-cache.json.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { createClient } from "@sanity/client";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSETS_DIR = path.join(ROOT, "scripts", "seed-assets");
const CACHE_FILE = path.join(ROOT, "scripts", ".seed-cache.json");
const SOURCES_FILE = path.join(ASSETS_DIR, "SOURCES.md");

function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    const full = path.join(ROOT, file);
    if (!fs.existsSync(full)) continue;
    for (const line of fs.readFileSync(full, "utf8").split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (!match) continue;
      let value = match[2].trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!(match[1] in process.env)) process.env[match[1]] = value;
    }
  }
}

loadEnv();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "j94y52pu";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-10-10";
const token =
  process.env.SANITY_API_TOKEN || process.env.SANITY_WRITE_TOKEN || "";

if (!token) {
  console.error(
    [
      "Missing SANITY_API_TOKEN.",
      "",
      "Create an Editor token at:",
      `  https://sanity.io/manage/project/${projectId}/api/tokens`,
      "",
      "Add it to .env.local (git-ignored):",
      "  SANITY_API_TOKEN=sk...",
      "",
      "Then run: node scripts/seed-sanity.mjs",
    ].join("\n")
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

const CATEGORIES = [
  {
    _id: "seed-category-laptops",
    title: "Laptops",
    description: "Powerful notebooks and ultrabooks for work, study and play.",
  },
  {
    _id: "seed-category-smartphones",
    title: "Smartphones",
    description: "Flagship and value phones with the latest features.",
  },
  {
    _id: "seed-category-tablets",
    title: "Tablets",
    description: "Portable screens for creativity, reading and entertainment.",
  },
  {
    _id: "seed-category-audio",
    title: "Audio",
    description: "Headphones, earbuds and speakers for every listening moment.",
  },
  {
    _id: "seed-category-wearables",
    title: "Wearables",
    description: "Smart watches and fitness trackers that keep you connected.",
  },
  {
    _id: "seed-category-accessories",
    title: "Accessories",
    description: "Chargers, power banks and everyday add-ons.",
  },
];

const PRODUCTS = [
  {
    key: "macbook-pro-14",
    title: 'MacBook Pro 14"',
    description:
      "Supercharged by the M3 Pro chip, the 14-inch MacBook Pro delivers exceptional performance and up to 18 hours of battery life in a portable design.",
    brand: "Apple",
    category: "laptops",
    price: 169900,
    rowprice: 199900,
    ratings: 4.8,
    isnew: true,
    position: "Bestsellers",
    quantity: 18,
  },
  {
    key: "dell-xps-13",
    title: "Dell XPS 13",
    description:
      "A stunning 13-inch ultrabook with an edge-to-edge keyboard, InfinityEdge display and a premium aluminium build for work on the go.",
    brand: "Dell",
    category: "laptops",
    price: 119900,
    rowprice: 139900,
    ratings: 4.6,
    isnew: false,
    position: "Featured",
    quantity: 24,
  },
  {
    key: "asus-zenbook-pro-duo",
    title: "ASUS Zenbook Pro Duo",
    description:
      "A dual-screen creativity powerhouse with a 4K OLED main display and ScreenPad Plus for multitasking without limits.",
    brand: "ASUS",
    category: "laptops",
    price: 184900,
    rowprice: 209900,
    ratings: 4.7,
    isnew: true,
    position: "Bestsellers",
    quantity: 12,
  },
  {
    key: "huawei-matebook-x-pro",
    title: "Huawei MateBook X Pro",
    description:
      "An ultra-light 13.9-inch laptop with a 3K touch display, a sleek metal chassis and all-day battery life.",
    brand: "Huawei",
    category: "laptops",
    price: 109900,
    rowprice: 129900,
    ratings: 4.5,
    isnew: false,
    position: "Featured",
    quantity: 20,
  },
  {
    key: "lenovo-yoga-920",
    title: "Lenovo Yoga 920",
    description:
      "A convertible 13.9-inch laptop with a 360-degree hinge, 4K touch display and long-lasting battery.",
    brand: "Lenovo",
    category: "laptops",
    price: 84900,
    rowprice: 99900,
    ratings: 4.4,
    isnew: false,
    position: "Featured",
    quantity: 14,
  },
  {
    key: "iphone-15-pro",
    title: "iPhone 15 Pro",
    description:
      "Forged in titanium with the A17 Pro chip, a customisable Action button and a pro camera system with 5x optical zoom.",
    brand: "Apple",
    category: "smartphones",
    price: 119900,
    rowprice: 134900,
    ratings: 4.9,
    isnew: true,
    position: "Bestsellers",
    quantity: 35,
  },
  {
    key: "galaxy-s10",
    title: "Samsung Galaxy S10",
    description:
      "Certified refurbished Galaxy S10 with a Dynamic AMOLED display, triple camera and wireless PowerShare.",
    brand: "Samsung",
    category: "smartphones",
    price: 24999,
    rowprice: 34999,
    ratings: 4.4,
    isnew: false,
    position: "Featured",
    quantity: 28,
  },
  {
    key: "ipad-mini",
    title: "iPad Mini",
    description:
      "A compact 8.3-inch iPad Mini with the A15 Bionic chip, Apple Pencil support and all-day battery life.",
    brand: "Apple",
    category: "tablets",
    price: 49900,
    rowprice: 54900,
    ratings: 4.7,
    isnew: false,
    position: "Bestsellers",
    quantity: 26,
  },
  {
    key: "galaxy-tab-s8-plus",
    title: "Samsung Galaxy Tab S8+",
    description:
      "A 12.4-inch AMOLED tablet with S Pen included, DeX productivity mode and a premium slim design.",
    brand: "Samsung",
    category: "tablets",
    price: 74999,
    rowprice: 89999,
    ratings: 4.6,
    isnew: false,
    position: "Featured",
    quantity: 15,
  },
  {
    key: "airpods-max",
    title: "AirPods Max",
    description:
      "High-fidelity over-ear headphones with Active Noise Cancellation, spatial audio and a breathable knit mesh canopy.",
    brand: "Apple",
    category: "audio",
    price: 59900,
    rowprice: 64900,
    ratings: 4.8,
    isnew: true,
    position: "Bestsellers",
    quantity: 22,
  },
  {
    key: "airpods-2",
    title: "AirPods (2nd Gen)",
    description:
      "Wireless earbuds with quick pairing, hands-free Siri and more than 24 hours of total listening time with the charging case.",
    brand: "Apple",
    category: "audio",
    price: 12900,
    rowprice: 14900,
    ratings: 4.7,
    isnew: false,
    position: "Featured",
    quantity: 60,
  },
  {
    key: "beats-flex",
    title: "Beats Flex",
    description:
      "All-day wireless earphones with the Apple W1 chip, magnetic earbuds and up to 12 hours of playback.",
    brand: "Beats",
    category: "audio",
    price: 4999,
    rowprice: 6999,
    ratings: 4.5,
    isnew: false,
    position: "Featured",
    quantity: 75,
  },
  {
    key: "homepod-mini",
    title: "HomePod Mini",
    description:
      "Room-filling 360-degree audio, Siri intelligence and smart home control in a compact design.",
    brand: "Apple",
    category: "audio",
    price: 10900,
    rowprice: 12900,
    ratings: 4.6,
    isnew: false,
    position: "Featured",
    quantity: 30,
  },
  {
    key: "apple-watch-series-4",
    title: "Apple Watch Series 4",
    description:
      "Certified refurbished Apple Watch with the ECG app, fall detection and a stunning edge-to-edge Retina display.",
    brand: "Apple",
    category: "wearables",
    price: 16999,
    rowprice: 24999,
    ratings: 4.5,
    isnew: false,
    position: "Featured",
    quantity: 18,
  },
  {
    key: "magsafe-battery-pack",
    title: "Apple MagSafe Battery Pack",
    description:
      "Snap-on portable power for iPhone with seamless MagSafe alignment and pass-through charging.",
    brand: "Apple",
    category: "accessories",
    price: 9900,
    rowprice: 11900,
    ratings: 4.4,
    isnew: false,
    position: "Featured",
    quantity: 40,
  },
  {
    key: "wireless-charging-pad",
    title: "Wireless Charging Pad",
    description:
      "A slim 15W wireless charging pad with a non-slip surface and universal Qi compatibility.",
    brand: "Tech Age",
    category: "accessories",
    price: 1799,
    rowprice: 2999,
    ratings: 4.3,
    isnew: false,
    position: "Featured",
    quantity: 55,
  },
];

const BANNERS = [
  {
    key: "banner-macbook",
    title: 'MacBook Pro 14"',
    subtitle: "Power. Unleashed.",
    price: 169900,
    description:
      "M3 Pro. Liquid Retina XDR. Up to 18 hours of battery life.",
    image: "banner-macbook",
  },
  {
    key: "banner-ipad",
    title: "iPad Mini",
    subtitle: "Big things. Mini size.",
    price: 49900,
    description:
      "A15 Bionic performance and Apple Pencil support in one hand.",
    image: "banner-ipad",
  },
  {
    key: "banner-iphone",
    title: "iPhone 15 Pro",
    subtitle: "Titanium. So Pro.",
    price: 119900,
    description:
      "The A17 Pro chip, a customisable Action button and a pro camera system.",
    image: "banner-iphone",
  },
];

const SOURCE_CREDITS = [
  "# Demo image sources",
  "",
  "These images are used only for the local demo seed. They are downloaded by",
  "`scripts/prepare-seed-assets.mjs` and are not committed to the repository.",
  "",
  "## DummyJSON",
  "",
  "Product renders for laptops, phones, tablets, audio, wearables and",
  "accessories come from the public DummyJSON demo catalog:",
  "https://dummyjson.com/products",
  "",
  "## Wikimedia Commons",
  "",
  "iPhone 15 Pro vector by Wikimedia Commons contributors, licensed CC BY-SA:",
  "https://commons.wikimedia.org/wiki/File:IPhone_15_Pro_Vector.svg",
  "",
];

function loadCache() {
  try {
    return JSON.parse(fs.readFileSync(CACHE_FILE, "utf8"));
  } catch {
    return {};
  }
}

function saveCache(cache) {
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2));
}

function assetFile(slug) {
  for (const ext of [".png", ".jpg", ".jpeg", ".webp"]) {
    const file = path.join(ASSETS_DIR, `${slug}${ext}`);
    if (fs.existsSync(file)) return file;
  }
  return null;
}

async function uploadImage(slug, cache) {
  const file = assetFile(slug);
  if (!file) throw new Error(`Missing image: scripts/seed-assets/${slug}.png`);

  const stat = fs.statSync(file);
  const fingerprint = crypto
    .createHash("sha1")
    .update(`${file}:${stat.size}:${stat.mtimeMs}`)
    .digest("hex");
  if (cache[slug]?.fingerprint === fingerprint && cache[slug]?.assetId) {
    console.log(`image ${slug}: cached ${cache[slug].assetId}`);
    return cache[slug].assetId;
  }

  const asset = await client.assets.upload("image", fs.createReadStream(file), {
    filename: path.basename(file),
    contentType: "image/png",
  });
  cache[slug] = { fingerprint, assetId: asset._id };
  saveCache(cache);
  console.log(`image ${slug}: uploaded ${asset._id}`);
  return asset._id;
}

function imageValue(assetId) {
  return {
    _type: "image",
    asset: { _type: "reference", _ref: assetId },
  };
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/["']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  console.log(`Seeding ${projectId}/${dataset} ...`);

  const cache = loadCache();
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.writeFileSync(SOURCES_FILE, SOURCE_CREDITS.join("\n"));

  const imageIds = {};

  for (const category of CATEGORIES) {
    await client.createOrReplace({
      _id: category._id,
      _type: "category",
      title: category.title,
      description: category.description,
    });
    console.log(`category ${category.title}`);
  }

  for (const product of PRODUCTS) {
    imageIds[product.key] = await uploadImage(product.key, cache);

    const category = CATEGORIES.find((c) => c.title.toLowerCase() === product.category);
    await client.createOrReplace({
      _id: `seed-product-${product.key}`,
      _type: "product",
      title: product.title,
      slug: { _type: "slug", current: slugify(product.title) },
      description: product.description,
      image: imageValue(imageIds[product.key]),
      category: category
        ? [
            {
              _key: category._id,
              _type: "reference",
              _ref: category._id,
            },
          ]
        : [],
      price: product.price,
      rowprice: product.rowprice,
      ratings: product.ratings,
      isnew: product.isnew,
      position: product.position,
      brand: product.brand,
      quantity: product.quantity,
    });
    console.log(`product ${product.title}`);
  }

  for (const banner of BANNERS) {
    imageIds[banner.image] = await uploadImage(banner.image, cache);
    await client.createOrReplace({
      _id: `seed-${banner.key}`,
      _type: "banner",
      title: banner.title,
      subtitle: banner.subtitle,
      price: banner.price,
      description: banner.description,
      image: imageValue(imageIds[banner.image]),
    });
    console.log(`banner ${banner.title}`);
  }

  const counts = await client.fetch(
    `{
      "categories": count(*[_type == "category" && _id in $categoryIds]),
      "products": count(*[_type == "product" && _id in $productIds]),
      "banners": count(*[_type == "banner" && _id in $bannerIds])
    }`,
    {
      categoryIds: CATEGORIES.map((c) => c._id),
      productIds: PRODUCTS.map((p) => `seed-product-${p.key}`),
      bannerIds: BANNERS.map((b) => `seed-${b.key}`),
    }
  );

  console.log("\nSeeded:");
  console.log(`  categories: ${counts.categories}`);
  console.log(`  products:   ${counts.products}`);
  console.log(`  banners:    ${counts.banners}`);
  console.log("\nDone. Open /studio or restart the dev server to see the catalog.");
}

main().catch((error) => {
  console.error("\nSeed failed:", error.message);
  process.exit(1);
});
