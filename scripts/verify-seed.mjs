/**
 * Verifies the demo seed: Sanity document counts, image URLs and Firestore
 * readiness. Safe to run at any time.
 *
 * Usage: node scripts/verify-seed.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@sanity/client";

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

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "j94y52pu";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-10-10",
  useCdn: false,
});

async function main() {
  console.log(`Sanity: ${projectId}/${dataset}`);

  const counts = await client.fetch(`{
    "categories": count(*[_type == "category"]),
    "products": count(*[_type == "product"]),
    "banners": count(*[_type == "banner"])
  }`);
  console.log(
    `  categories=${counts.categories} products=${counts.products} banners=${counts.banners}`
  );

  const products = await client.fetch(
    `*[_type == "product"] | order(title asc) {
      title, price, "category": category[0]->title,
      "ref": image.asset._ref, "url": image.asset->url
    }`
  );

  let bad = 0;
  for (const product of products) {
    const url = product.url
      ? `${product.url}?w=100&h=100&fit=crop&auto=format`
      : null;
    let status = "NO-ASSET";
    if (url) {
      try {
        const res = await fetch(url, { method: "HEAD" });
        status = res.ok ? "ok" : `HTTP ${res.status}`;
      } catch (err) {
        status = `ERR ${err.message}`;
      }
    }
    if (status !== "ok") bad += 1;
    console.log(
      `  ${status === "ok" ? "ok " : "!! "} ${product.title.padEnd(28)} ` +
        `${String(product.category ?? "NO-CATEGORY").padEnd(12)} ` +
        `₹${product.price.toLocaleString("en-IN")}  image:${status}`
    );
  }

  const banners = await client.fetch(
    `*[_type == "banner"] | order(title asc) { title, "url": image.asset->url }`
  );
  for (const banner of banners) {
    console.log(`  banner: ${banner.title} ${banner.url ? "ok" : "NO-ASSET"}`);
  }

  console.log(
    bad === 0
      ? "\nSanity seed looks good."
      : `\n${bad} product image(s) failed to load.`
  );

  // Firestore check: count seeded orders per demo account.
  const key = process.env.FIREBASE_SERVICE_ACCOUNT_KEY || "";
  if (!key) {
    console.log("\nFirestore: FIREBASE_SERVICE_ACCOUNT_KEY not set.");
    return;
  }
  try {
    const account = JSON.parse(key);
    const { cert, getApps, initializeApp } = await import("firebase-admin/app");
    const { getFirestore } = await import("firebase-admin/firestore");

    if (!getApps().length) {
      initializeApp({ credential: cert(account) });
    }

    const emails = (process.env.DEMO_EMAILS || "")
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean);
    if (!emails.length && process.env.ADMIN_EMAIL) {
      emails.push(process.env.ADMIN_EMAIL.toLowerCase());
    }

    console.log(`\nFirestore project: ${account.project_id}`);
    const db = getFirestore();
    for (const email of emails) {
      const snapshot = await db
        .collection("users")
        .doc(email)
        .collection("orders")
        .get();
      console.log(`  ${email}: ${snapshot.size} order(s)`);
    }
  } catch (error) {
    console.log(
      `\nFirestore check failed: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
  }
}

main().catch((error) => {
  console.error("Verification failed:", error.message);
  process.exit(1);
});
