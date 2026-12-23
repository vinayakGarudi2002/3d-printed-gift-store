import express from "express";
import { createServer } from "vite";

import worker from "./public/_worker.js";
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
app.post(
  "/api/:action",
  express.raw({ type: () => true, limit: "5mb" }),
  async (req, res) => {
    const response = await worker.fetch(
      new Request("http://" + req.headers.host + req.originalUrl, {
        method: "POST",
        headers: req.headers,
        body: req.body,
      }),
      {},
    );
    res
      .status(response.status)
      .set(Object.fromEntries(response.headers))
      .send(await response.text());
  },
);
app.use(vite.middlewares);
app.listen(5173, "127.0.0.1", () => console.log("Aayam http://127.0.0.1:5173"));
