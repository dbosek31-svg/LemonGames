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
  });
});

// Server-to-server authentication test. Keep LEMON_API_KEY in Render only;
// never place it in public browser JavaScript or commit it to GitHub.
function hasValidApiKey(req) {
  const expected = process.env.LEMON_API_KEY;
  const match = (req.get("authorization") || "").match(/^Bearer\s+(.+)$/i);

  if (!expected || !match) return false;

  // Hash both values first so timingSafeEqual always compares equal-length buffers.
  const expectedDigest = createHash("sha256").update(expected, "utf8").digest();
  const suppliedDigest = createHash("sha256").update(match[1], "utf8").digest();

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
  console.log(`Lemon Games listening on http://${HOST}:${PORT}`);
});
