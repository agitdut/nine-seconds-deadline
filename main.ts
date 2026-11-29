// nine-seconds-deadline: copies POST.json (the X post address) to the output dir.
// Stdlib only, no network, no wall clock, deterministic: two runs write the same bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

// Fail loudly on a malformed POST.json instead of shipping a bad file.
const post = JSON.parse(readFileSync(join(botDir, "POST.json"), "utf8")) as unknown;
if (typeof post !== "object" || post === null || typeof (post as { url?: unknown }).url !== "string") {
  throw new Error("POST.json must be an object with a string url");
}
const url = (post as { url: string }).url;
if (!/^https:\/\/(x\.com|twitter\.com)\/\S+\/status\/\d+$/.test(url)) {
  throw new Error("POST.json url must be an X post address");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
