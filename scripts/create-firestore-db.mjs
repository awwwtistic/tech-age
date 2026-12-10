import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleAuth } from "google-auth-library";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const env = fs.readFileSync(path.join(root, ".env.local"), "utf8");
const m = env.match(/^FIREBASE_SERVICE_ACCOUNT_KEY=(.*)$/m);
const key = JSON.parse(m[1].trim());
const auth = new GoogleAuth({
  credentials: key,
  scopes: ["https://www.googleapis.com/auth/cloud-platform"],
});
const client = await auth.getClient();
const { token } = await client.getAccessToken();
const headers = {
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
};
const project = key.project_id;

const res = await fetch(
  `https://firestore.googleapis.com/v1/projects/${project}/databases?databaseId=${encodeURIComponent(
    "(default)"
  )}`,
  {
    method: "POST",
    headers,
    body: JSON.stringify({
      locationId: "asia-south1",
      type: "FIRESTORE_NATIVE",
    }),
  }
);
const body = await res.json();
console.log("create status:", res.status);
console.log(JSON.stringify(body).slice(0, 1200));

if (body.name) {
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 5000));
    const opRes = await fetch(`https://firestore.googleapis.com/v1/${body.name}`, {
      headers,
    });
    const op = await opRes.json();
    if (op.done) {
      console.log("operation done, error:", JSON.stringify(op.error || null));
      break;
    }
    process.stdout.write(".");
  }
  console.log();
}

const list = await fetch(
  `https://firestore.googleapis.com/v1/projects/${project}/databases`,
  { headers }
);
console.log("databases:", (await list.text()).slice(0, 1500));
