import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function resolveSha() {
  const envSha = (process.env.GITHUB_SHA || process.env.NEXT_PUBLIC_BUILD_SHA || "").trim();
  if (envSha) {
    return {
      fullSha: envSha,
      sha: envSha.slice(0, 7),
    };
  }
  try {
    const fullSha = execSync("git rev-parse HEAD", { encoding: "utf8" }).trim();
    return {
      fullSha,
      sha: fullSha.slice(0, 7),
    };
  } catch {
    return {
      fullSha: "dev",
      sha: "dev",
    };
  }
}

const { sha, fullSha } = resolveSha();
const payload = {
  sha,
  fullSha,
  builtAt: new Date().toISOString(),
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

const outPath = path.join(process.cwd(), "public", "build-meta.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
console.log(`[stamp-build] wrote ${outPath} (sha=${sha})`);
