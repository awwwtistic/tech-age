/**
 * Deploys firestore.rules to the Firebase project in FIREBASE_SERVICE_ACCOUNT_KEY.
 *
 * Firestore must already be enabled and a database created in the Firebase
 * console. The service account needs permission to manage Firebase Rules
 * (the Editor role normally includes it).
 *
 * Usage: node scripts/deploy-firestore-rules.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleAuth } from "google-auth-library";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RULES_FILE = path.join(ROOT, "firestore.rules");
const RELEASE_ID = "cloud.firestore";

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

const rawKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY || "";
if (!rawKey) {
  console.error("Missing FIREBASE_SERVICE_ACCOUNT_KEY in .env.local.");
  process.exit(1);
}

const serviceAccount = JSON.parse(rawKey);
const projectId = serviceAccount.project_id;
const rules = fs.readFileSync(RULES_FILE, "utf8");

async function main() {
  const auth = new GoogleAuth({
    credentials: serviceAccount,
    scopes: ["https://www.googleapis.com/auth/cloud-platform"],
  });
  const client = await auth.getClient();
  const { token } = await client.getAccessToken();
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const base = "https://firebaserules.googleapis.com/v1";
  const rulesetUrl = `${base}/projects/${projectId}/rulesets`;

  console.log(`Deploying firestore.rules to ${projectId} ...`);

  const createRes = await fetch(rulesetUrl, {
    method: "POST",
    headers,
    body: JSON.stringify({
      source: {
        files: [{ name: "firestore.rules", content: rules }],
      },
    }),
  });
  const created = await createRes.json();
  if (!createRes.ok) {
    throw new Error(
      `Could not create ruleset (HTTP ${createRes.status}): ${
        created.error?.message || JSON.stringify(created)
      }`
    );
  }
  console.log(`ruleset: ${created.name}`);

  const releaseName = `projects/${projectId}/releases/${RELEASE_ID}`;
  const updateRes = await fetch(`${base}/${releaseName}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({
      release: {
        name: releaseName,
        rulesetName: created.name,
      },
      updateMask: "rulesetName",
    }),
  });

  if (updateRes.status === 404) {
    // Newly created Firestore databases have no cloud.firestore release yet.
    const createReleaseRes = await fetch(`${base}/projects/${projectId}/releases`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: releaseName,
        rulesetName: created.name,
      }),
    });
    const createdRelease = await createReleaseRes.json();
    if (!createReleaseRes.ok) {
      throw new Error(
        `Could not create release (HTTP ${createReleaseRes.status}): ${
          createdRelease.error?.message || JSON.stringify(createdRelease)
        }`
      );
    }
    console.log(`release: ${createdRelease.name} -> ${createdRelease.rulesetName}`);
    console.log("Firestore rules deployed.");
    return;
  }

  const updated = await updateRes.json();
  if (!updateRes.ok) {
    throw new Error(
      `Could not update release (HTTP ${updateRes.status}): ${
        updated.error?.message || JSON.stringify(updated)
      }`
    );
  }

  console.log(`release: ${updated.name} -> ${updated.rulesetName}`);
  console.log("Firestore rules deployed.");
}

main().catch((error) => {
  console.error("\nRules deploy failed:", error.message);
  if (/Firebase Rules API|has not been used|disabled/i.test(error.message)) {
    console.error(
      "Enable the Cloud Firestore API in the Firebase console first:"
    );
    console.error(`  https://console.firebase.google.com/project/${projectId}/firestore`);
  }
  process.exit(1);
});
