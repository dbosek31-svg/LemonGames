import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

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
