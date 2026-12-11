import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash, timingSafeEqual } from "node:crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const BLOCKED_PATHS = new Set([
  "/server.js",
  "/package.json",
  "/package-lock.json",
  "/metadata.json",
]);

// Public, non-sensitive status endpoint for monitoring the LemonGames backend.
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "LemonGames API",
    apiKeyConfigured: Boolean(process.env.LEMON_API_KEY),
    upstreamConfigured: Boolean(process.env.UPSTREAM_API_URL),
  });
});

// Server-to-server authentication test. Keep LEMON_API_KEY in Render only;
// never place it in public browser JavaScript or commit it to GitHub.
function hasValidApiKey(req) {
  const expected = process.env.LEMON_API_KEY;
  if (!expected) return false;

  const authHeader = req.get("authorization") || "";
  const separator = authHeader.indexOf(" ");
  const scheme = separator >= 0 ? authHeader.slice(0, separator) : "";
  const token = separator >= 0 ? authHeader.slice(separator + 1).trim() : "";
  if (scheme.toLowerCase() !== "bearer" || !token) return false;

  const expectedDigest = createHash("sha256").update(expected, "utf8").digest();
  const suppliedDigest = createHash("sha256").update(token, "utf8").digest();
  return timingSafeEqual(expectedDigest, suppliedDigest);
}

app.post("/api/secure/ping", (req, res) => {
  if (!process.env.LEMON_API_KEY) {
    return res.status(503).json({
      ok: false,
      error: "Server API key is not configured.",
    });
  }

  if (!hasValidApiKey(req)) {
    return res.status(401).json({
      ok: false,
      error: "Unauthorized.",
    });
  }

  return res.json({
    ok: true,
    authenticated: true,
    service: "LemonGames API",
  });
});

// Fixed-destination reverse proxy for a backend API you control.
// The destination comes only from server-side Render configuration;
// the browser cannot supply or override the destination host.
const proxyMethods = new Set(["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"]);
const MAX_PROXY_REQUEST_BYTES = 2 * 1024 * 1024;
const MAX_PROXY_RESPONSE_BYTES = 8 * 1024 * 1024;

async function readLimitedResponse(response, maxBytes) {
  if (!response.body) return Buffer.alloc(0);

  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;

  try {
    while (true) {
      const result = await reader.read();
      if (result.done) break;

      total += result.value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error("Upstream response exceeded the size limit.");
      }

      chunks.push(Buffer.from(result.value));
    }
  } finally {
    reader.releaseLock();
  }

  return Buffer.concat(chunks, total);
}

app.use(
  "/api/external",
  express.raw({ type: "*/*", limit: MAX_PROXY_REQUEST_BYTES }),
  async (req, res) => {
    if (!proxyMethods.has(req.method)) {
      return res.status(405).json({
        ok: false,
        error: "Method not allowed.",
      });
    }

    const configuredUrl = process.env.UPSTREAM_API_URL;
    if (!configuredUrl) {
      return res.status(503).json({
        ok: false,
        error: "UPSTREAM_API_URL is not configured in Render.",
      });
    }

    let upstreamBase;
    try {
      upstreamBase = new URL(configuredUrl);
      if (
        upstreamBase.protocol !== "https:" ||
        upstreamBase.username ||
        upstreamBase.password ||
        upstreamBase.search ||
        upstreamBase.hash
      ) {
        throw new Error("The upstream must be a base HTTPS URL without credentials, query, or fragment.");
      }
    } catch {
      return res.status(503).json({
        ok: false,
        error: "UPSTREAM_API_URL must be a valid base HTTPS URL.",
      });
    }

    // Preserve the configured host and base path. Only the path/query can vary.
    let suffix = req.originalUrl.slice("/api/external".length);
    while (suffix.startsWith("/")) suffix = suffix.slice(1);

    const basePath = upstreamBase.pathname.endsWith("/")
      ? upstreamBase.pathname
      : upstreamBase.pathname + "/";
    upstreamBase.pathname = basePath;

    const upstreamUrl = new URL(suffix, upstreamBase);
    if (
      upstreamUrl.origin !== upstreamBase.origin ||
      !upstreamUrl.pathname.startsWith(basePath)
    ) {
      return res.status(400).json({
        ok: false,
        error: "Invalid upstream path.",
      });
    }

    const headers = new Headers();
    for (const name of ["accept", "content-type"]) {
      const value = req.get(name);
      if (value) headers.set(name, value);
    }

    // Optional credential for the configured upstream API; never supplied by the browser.
    if (process.env.UPSTREAM_API_KEY) {
      headers.set("authorization", "Bearer " + process.env.UPSTREAM_API_KEY);
    }

    const bodyAllowed = !["GET", "HEAD"].includes(req.method);
    const body = bodyAllowed && Buffer.isBuffer(req.body) && req.body.length
      ? req.body
      : undefined;

    let upstreamResponse;
    try {
      upstreamResponse = await fetch(upstreamUrl, {
        method: req.method,
        headers,
        body,
        redirect: "manual",
        signal: AbortSignal.timeout(15000),
      });
    } catch {
      return res.status(502).json({
        ok: false,
        error: "Could not reach the configured upstream API.",
      });
    }

    for (const name of ["content-type", "cache-control", "etag", "last-modified", "retry-after"]) {
      const value = upstreamResponse.headers.get(name);
      if (value) res.setHeader(name, value);
    }

    if (
      req.method === "HEAD" ||
      upstreamResponse.status === 204 ||
      upstreamResponse.status === 304
    ) {
      return res.status(upstreamResponse.status).end();
    }

    try {
      const responseBody = await readLimitedResponse(
        upstreamResponse,
        MAX_PROXY_RESPONSE_BYTES,
      );
      return res.status(upstreamResponse.status).send(responseBody);
    } catch {
      return res.status(502).json({
        ok: false,
        error: "The upstream response was too large or could not be read.",
      });
    }
  },
);

// Return JSON for unknown API routes instead of falling through to index.html.
app.use("/api", (_req, res) => {
  res.status(404).json({ ok: false, error: "API route not found." });
});

app.use((req, res, next) => {
  const reqPath = req.path;
  if (
    BLOCKED_PATHS.has(reqPath) ||
    reqPath === "/node_modules" ||
    reqPath.startsWith("/node_modules/")
  ) {
    return res.status(404).send("Not found");
  }
  next();
});

app.use(
  express.static(__dirname, {
    dotfiles: "ignore",
    index: ["index.html"],
    setHeaders(res, filePath) {
      if (filePath.endsWith(".webmanifest")) {
        res.setHeader("Content-Type", "application/manifest+json; charset=utf-8");
      }
    },
  })
);

app.listen(PORT, HOST, () => {
  console.log("Lemon Games listening on http://" + HOST + ":" + PORT);
});
