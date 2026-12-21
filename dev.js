import express from "express";
import { createServer } from "vite";

process.env.LOCAL_DEVELOPMENT ??= "true";
const { default: api } = await import("./api/index.js");
const app = express();
const vite = await createServer({
  server: {
    middlewareMode: true,
    fs: {
      deny: [
        ".env",
        ".env.*",
        "**/.git/**",
        "**/.local/**",
        "**/.codex-attachments/**",
      ],
    },
  },
});
app.use((req, res, next) =>
  req.path.startsWith("/api/") ? api(req, res, next) : next(),
);
app.use(vite.middlewares);
app.listen(5173, "127.0.0.1", () => console.log("Kissa http://127.0.0.1:5173"));
