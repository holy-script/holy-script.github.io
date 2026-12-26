import fs from "node:fs";
import path from "node:path";

const USER = "holy-script";
const OUT = path.join(process.cwd(), "data", "github-activity.json");

async function main() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/events/public?per_page=30`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "holyscript-portfolio-build",
      },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const events = await res.json();
    if (!Array.isArray(events)) throw new Error("Unexpected response shape");

    const repos = [];
    let pushCount = 0;
    for (const ev of events) {
      if (ev?.type === "PushEvent") {
        pushCount += 1;
      }
      const name = ev?.repo?.name;
      if (name && !repos.includes(name)) {
        repos.push(name);
      }
      if (repos.length >= 4) break;
    }

    const payload = {
      user: USER,
      fetchedAt: new Date().toISOString(),
      recentRepos: repos.length ? repos : ["holy-script/holyscript", "holy-script/fabric", "holy-script/QAgent"],
      pushCount,
    };
    fs.writeFileSync(OUT, JSON.stringify(payload, null, 2) + "\n", "utf8");
    console.log(`[github-activity] updated ${OUT} (${pushCount} recent pushes across ${payload.recentRepos.length} repos)`);
  } catch (err) {
    console.warn(`[github-activity] keeping cached ${OUT} (${err instanceof Error ? err.message : String(err)})`);
  } finally {
    clearTimeout(timer);
  }
}

main();
