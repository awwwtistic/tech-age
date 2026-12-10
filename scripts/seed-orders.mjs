/**
 * Seeds demo Firestore orders for one user email.
 *
 * Requirements:
 *   - FIREBASE_SERVICE_ACCOUNT_KEY in .env.local (single-line service account JSON)
 *   - The Sanity catalog already seeded (node scripts/seed-sanity.mjs)
 *
 * Usage:
 *   node scripts/seed-orders.mjs --email=you@example.com
 *   SEED_ORDER_EMAIL=you@example.com node scripts/seed-orders.mjs
 *
 * The email must match the account you sign in with, because orders are read
 * from users/{email}/orders/{orderId}.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@sanity/client";
import { cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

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

const emailArg = process.argv.find((arg) => arg.startsWith("--email="));
const emails = (
  (emailArg ? emailArg.split("=").slice(1).join("=") : "") ||
  process.env.SEED_ORDER_EMAIL ||
  process.env.ADMIN_EMAIL ||
  ""
)
  .split(",")
  .map((value) => value.trim().toLowerCase())
  .filter(Boolean);

if (!emails.length) {
  console.error(
    [
      "Missing demo account email.",
      "",
      "Usage:",
      "  node scripts/seed-orders.mjs --email=you@example.com",
      "  node scripts/seed-orders.mjs --email=one@example.com,two@example.com",
      "",
      "Use the email you sign in with (Google/GitHub) so the orders appear",
      "under your account.",
    ].join("\n")
  );
  process.exit(1);
}

const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY || "";
if (!serviceAccountKey) {
  console.error(
    [
      "Missing FIREBASE_SERVICE_ACCOUNT_KEY in .env.local.",
      "",
      "Create a service account key in Firebase console:",
      "  Project settings -> Service accounts -> Generate new private key",
      "",
      "Then paste the whole JSON on one line:",
      "  FIREBASE_SERVICE_ACCOUNT_KEY={\"type\":\"service_account\",...}",
    ].join("\n")
  );
  process.exit(1);
}

let serviceAccount;
try {
  serviceAccount = JSON.parse(serviceAccountKey);
} catch {
  console.error(
    "FIREBASE_SERVICE_ACCOUNT_KEY is not valid JSON. Keep the whole service-account JSON on a single line."
  );
  process.exit(1);
}

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const sanity = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "lhplqcte",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-10-10",
  useCdn: false,
});

const ORDER_PLANS = [
  {
    id: "cs_test_seed0001a2b3c4d5e6",
    items: [
      { key: "macbook-pro-14", quantity: 1 },
      { key: "airpods-max", quantity: 1 },
    ],
    daysAgo: 18,
  },
  {
    id: "cs_test_seed0002b3c4d5e6f7",
    items: [
      { key: "iphone-15-pro", quantity: 1 },
      { key: "magsafe-battery-pack", quantity: 1 },
      { key: "wireless-charging-pad", quantity: 1 },
    ],
    daysAgo: 11,
  },
  {
    id: "cs_test_seed0003c4d5e6f7g8",
    items: [
      { key: "galaxy-tab-s8-plus", quantity: 1 },
      { key: "apple-watch-series-4", quantity: 1 },
    ],
    daysAgo: 6,
  },
  {
    id: "cs_test_seed0004d5e6f7g8h9",
    items: [
      { key: "airpods-2", quantity: 2 },
      { key: "beats-flex", quantity: 1 },
    ],
    daysAgo: 2,
  },
];

function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

async function main() {
  const keys = [
    ...new Set(ORDER_PLANS.flatMap((order) => order.items.map((i) => i.key))),
  ];
  const productIds = keys.map((key) => `seed-product-${key}`);

  const products = await sanity.fetch(
    `*[_type == "product" && _id in $ids]`,
    { ids: productIds }
  );
  const byKey = new Map(
    products.map((product) => [product._id.replace("seed-product-", ""), product])
  );

  const missing = keys.filter((key) => !byKey.has(key));
  if (missing.length) {
    throw new Error(
      `Products missing from Sanity: ${missing.join(", ")}. Run node scripts/seed-sanity.mjs first.`
    );
  }

  const orderDocs = ORDER_PLANS.map((plan) => {
    const items = plan.items.map(({ key, quantity }) => {
      const product = byKey.get(key);
      return {
        _id: product._id,
        _type: product._type,
        title: product.title,
        slug: product.slug,
        description: product.description,
        image: product.image,
        category: product.category,
        price: product.price,
        rowprice: product.rowprice,
        ratings: product.ratings,
        isnew: product.isnew,
        position: product.position,
        brand: product.brand,
        quantity,
      };
    });

    const amount = Number(
      items
        .reduce((sum, item) => sum + item.price * item.quantity, 0)
        .toFixed(2)
    );

    return { plan, items, amount };
  });

  for (const email of emails) {
    const userRef = db.collection("users").doc(email);

    for (const { plan, items, amount } of orderDocs) {
      await userRef.collection("orders").doc(plan.id).set({
        email,
        value: { amount, items },
        createdAt: daysAgo(plan.daysAgo),
      });

      console.log(
        `[${email}] order ${plan.id}: ${items.length} item(s), amount ₹${amount.toLocaleString("en-IN")}`
      );
    }
  }

  console.log(
    `\nSeeded ${ORDER_PLANS.length} orders for ${emails.length} account(s): ${emails.join(", ")}.`
  );
  console.log("Sign in with these emails and open /orders to review them.");
}

main().catch((error) => {
  console.error("\nOrder seed failed:", error.message);
  process.exit(1);
});
