import fs from "node:fs";
import path from "node:path";

const MAC_APPS = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
];
const LINUX_NAMES = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"];

function isFile(file) {
  try {
    return fs.statSync(file).isFile();
  } catch {
    return false;
  }
}

/**
 * Locate a Chromium-family browser. `SEOKIT_BROWSER` wins and must be an absolute path to an existing file
 * (a wrong override throws instead of silently falling back). Returns null when nothing is found.
 * `platform`, `env` and `exists` are injectable so discovery can be tested without installing browsers.
 */
export function findBrowser({ env = process.env, platform = process.platform, exists = isFile } = {}) {
  const override = env.SEOKIT_BROWSER;
  if (override) {
    const abs = platform === "win32" ? path.win32.isAbsolute(override) : path.posix.isAbsolute(override);
    if (!abs) throw new Error(`SEOKIT_BROWSER phải là đường dẫn tuyệt đối: ${override}`);
    if (!exists(override)) throw new Error(`SEOKIT_BROWSER không trỏ tới file tồn tại: ${override}`);
    return override;
  }
  let candidates = [];
  if (platform === "darwin") {
    candidates = MAC_APPS;
  } else if (platform === "win32") {
    const rel = [["Google", "Chrome", "Application", "chrome.exe"], ["Microsoft", "Edge", "Application", "msedge.exe"]];
    for (const key of ["ProgramFiles", "ProgramFiles(x86)", "LocalAppData"]) {
      if (!env[key]) continue;
      for (const parts of rel) candidates.push(path.win32.join(env[key], ...parts));
    }
  } else {
    const dirs = (env.PATH ?? "").split(path.delimiter).filter(Boolean);
    for (const name of LINUX_NAMES) for (const dir of dirs) candidates.push(path.posix.join(dir, name));
  }
  return candidates.find((candidate) => exists(candidate)) ?? null;
}
