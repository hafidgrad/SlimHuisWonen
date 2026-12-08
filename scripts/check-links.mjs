/**
 * Crawlt de site na een productie-build en controleert alle interne links.
 *
 * Meldt:
 *  - links die 404 geven
 *  - links die naar een 3xx-redirect wijzen
 *  - links naar pagina's met <meta name="robots" content="noindex...">
 *
 * Bekende, geaccepteerde uitzondering: producten in de categorieën
 * slimme-cameras, slimme-deurbellen en slimme-sloten zijn bewust noindex
 * (de site focust niet meer op die categorieën), maar de pagina's blijven
 * live en bruikbaar. Links naar die producten worden apart gerapporteerd
 * als "bekende uitzondering" en tellen niet mee als melding.
 *
 * Gebruik:
 *   npm run build
 *   node scripts/check-links.mjs
 *     (start zelf een productieserver op een vrije poort en sluit die na het crawlen)
 *
 *   npm run build && npm run start   (in een ander venster/achtergrond)
 *   node scripts/check-links.mjs --base http://localhost:3000
 *     (crawlt een al draaiende server, start of stopt er zelf geen)
 *
 * Exit code 1 als er meldingen zijn, 0 als de site schoon is.
 */

import { spawn } from "child_process";
import net from "net";
import { products } from "../data/products.js";

const NOINDEX_EXCEPTION_CATEGORIES = new Set([
  "slimme-cameras",
  "slimme-deurbellen",
  "slimme-sloten",
]);
const NOINDEX_EXCEPTION_PATHS = new Set(
  products
    .filter((p) => NOINDEX_EXCEPTION_CATEGORIES.has(p.category))
    .map((p) => `/producten/${p.slug}`)
);

const ROOT = process.cwd();
const START_PATH = "/";
const MAX_PAGES = 2000;

function findFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.listen(0, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
    server.on("error", reject);
  });
}

function waitForServer(baseUrl, timeoutMs = 60000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = async () => {
      try {
        const res = await fetch(baseUrl + "/", { redirect: "manual" });
        if (res.status) return resolve();
      } catch {
        // server not up yet
      }
      if (Date.now() - start > timeoutMs) {
        return reject(new Error("Timeout waiting for server to start"));
      }
      setTimeout(tryOnce, 500);
    };
    tryOnce();
  });
}

function isInternalLink(href) {
  if (!href) return false;
  if (href.startsWith("#")) return false;
  if (href.startsWith("mailto:") || href.startsWith("tel:")) return false;
  if (href.startsWith("http://") || href.startsWith("https://")) {
    return href.includes("slimhuiswonen.nl");
  }
  return href.startsWith("/");
}

function normalizePath(href) {
  try {
    const url = new URL(href, "https://www.slimhuiswonen.nl");
    return url.pathname + (url.search || "");
  } catch {
    return href;
  }
}

function isCrawlableContentType(contentType) {
  return !!contentType && contentType.includes("text/html");
}

function extractLinks(html) {
  const links = new Set();
  // <a ...href="...">  and  <Link-rendered a> are all plain <a> tags in final HTML
  const re = /<a\b[^>]*\bhref=["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(html))) {
    links.add(m[1]);
  }
  return [...links];
}

function hasNoindex(html) {
  return /<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
}

async function crawl(baseUrl) {
  const visited = new Map(); // path -> { status, redirectTo, noindex }
  const linkedFrom = new Map(); // targetPath -> Set(sourcePath)
  const queue = [START_PATH];
  const queued = new Set(queue);

  while (queue.length > 0 && visited.size < MAX_PAGES) {
    const path = queue.shift();
    if (visited.has(path)) continue;

    let res;
    try {
      res = await fetch(baseUrl + path, { redirect: "manual" });
    } catch (err) {
      visited.set(path, { status: "ERROR", error: String(err) });
      continue;
    }

    const status = res.status;
    const entry = { status };

    if (status >= 300 && status < 400) {
      const location = res.headers.get("location") || "";
      entry.redirectTo = normalizePath(location);
      visited.set(path, entry);
      // Volg de redirect verder voor het ontdekken van meer pagina's.
      if (entry.redirectTo && !queued.has(entry.redirectTo) && isInternalLink(entry.redirectTo)) {
        queued.add(entry.redirectTo);
        queue.push(entry.redirectTo);
      }
      continue;
    }

    if (status === 404) {
      visited.set(path, entry);
      continue;
    }

    if (status >= 200 && status < 300) {
      const contentType = res.headers.get("content-type") || "";
      if (!isCrawlableContentType(contentType)) {
        visited.set(path, entry);
        continue;
      }
      const html = await res.text();
      entry.noindex = hasNoindex(html);
      visited.set(path, entry);

      for (const rawHref of extractLinks(html)) {
        if (!isInternalLink(rawHref)) continue;
        const target = normalizePath(rawHref);
        if (!linkedFrom.has(target)) linkedFrom.set(target, new Set());
        linkedFrom.get(target).add(path);
        if (!queued.has(target)) {
          queued.add(target);
          queue.push(target);
        }
      }
      continue;
    }

    visited.set(path, entry);
  }

  return { visited, linkedFrom };
}

function parseArgs(argv) {
  const args = { base: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--base" && argv[i + 1]) {
      args.base = argv[i + 1].replace(/\/+$/, "");
      i++;
    }
  }
  return args;
}

async function main() {
  const { base } = parseArgs(process.argv.slice(2));

  let baseUrl = base;
  let stopServer = () => {};

  if (!baseUrl) {
    const port = await findFreePort();
    baseUrl = `http://localhost:${port}`;

    console.log(`Starten productieserver op poort ${port}...`);
    const server = spawn(
      "npx",
      ["next", "start", "-p", String(port)],
      { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"], shell: process.platform === "win32" }
    );

    let serverError = "";
    server.stderr.on("data", (d) => {
      serverError += d.toString();
    });

    stopServer = () => {
      if (process.platform === "win32") {
        spawn("taskkill", ["/pid", String(server.pid), "/f", "/t"]);
      } else {
        server.kill("SIGTERM");
      }
    };

    try {
      await waitForServer(baseUrl);
    } catch (err) {
      console.error("Server kon niet starten:", err.message);
      console.error(serverError);
      stopServer();
      process.exit(1);
    }
  } else {
    console.log(`Gebruik bestaande server op ${baseUrl}`);
    try {
      await waitForServer(baseUrl, 5000);
    } catch (err) {
      console.error(`Geen server bereikbaar op ${baseUrl}:`, err.message);
      process.exit(1);
    }
  }

  console.log("Crawlen gestart vanaf /...\n");

  let result;
  try {
    result = await crawl(baseUrl);
  } finally {
    stopServer();
  }

  const { visited, linkedFrom } = result;

  const findings = [];
  const knownExceptions = [];

  for (const [target, sources] of linkedFrom) {
    const info = visited.get(target);
    if (!info) continue;

    if (info.status === 404) {
      findings.push({ type: "404", target, sources: [...sources] });
    } else if (info.status >= 300 && info.status < 400) {
      findings.push({
        type: "redirect",
        target,
        redirectTo: info.redirectTo,
        sources: [...sources],
      });
    } else if (info.status >= 200 && info.status < 300 && info.noindex) {
      if (NOINDEX_EXCEPTION_PATHS.has(target)) {
        knownExceptions.push({ target, sources: [...sources] });
      } else {
        findings.push({ type: "noindex", target, sources: [...sources] });
      }
    }
  }

  console.log(`Pagina's gecrawld: ${visited.size}`);
  console.log(`Unieke interne links gevonden: ${linkedFrom.size}`);
  console.log(`Meldingen: ${findings.length}`);
  console.log(`Bekende uitzonderingen (camera's/deurbellen/sloten, noindex maar live): ${knownExceptions.length}\n`);

  if (knownExceptions.length > 0) {
    console.log("ℹ️ Bekende uitzondering — noindex maar bewust live en gelinkt:");
    for (const e of knownExceptions) {
      console.log(`  ${e.target}`);
      for (const s of e.sources) console.log(`    <- ${s}`);
    }
    console.log("");
  }

  if (findings.length === 0) {
    console.log("✅ Geen kapotte links, redirects of noindex-links gevonden.");
    process.exit(0);
  }

  const byType = { 404: [], redirect: [], noindex: [] };
  for (const f of findings) byType[f.type].push(f);

  if (byType["404"].length > 0) {
    console.log(`\n❌ Links naar 404 (${byType["404"].length}):`);
    for (const f of byType["404"]) {
      console.log(`  ${f.target}`);
      for (const s of f.sources) console.log(`    <- ${s}`);
    }
  }

  if (byType.redirect.length > 0) {
    console.log(`\n⚠️ Links naar een redirect (${byType.redirect.length}):`);
    for (const f of byType.redirect) {
      console.log(`  ${f.target} -> ${f.redirectTo}`);
      for (const s of f.sources) console.log(`    <- ${s}`);
    }
  }

  if (byType.noindex.length > 0) {
    console.log(`\n⚠️ Links naar een noindex-pagina (${byType.noindex.length}):`);
    for (const f of byType.noindex) {
      console.log(`  ${f.target}`);
      for (const s of f.sources) console.log(`    <- ${s}`);
    }
  }

  process.exit(1);
}

main();
