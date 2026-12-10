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
const res = await fetch(
  `https://firestore.googleapis.com/v1/projects/${key.project_id}/databases`,
  { headers: { Authorization: `Bearer ${token}` } }
);
console.log("project:", key.project_id);
console.log("status:", res.status);
console.log((await res.text()).slice(0, 2500));
