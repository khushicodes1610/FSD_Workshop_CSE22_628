import http from "node:http";
import { createLogger } from "./logger.js";
import { validateTaskPayload } from "./validator.js";

const logger = createLogger();

export function createApp() {
  const tasks = [];
  let nextId = 1;

  function sendJson(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data));
  }

  return http.createServer((req, res) => {
    const url = new URL(req.url || "/", "http://localhost");
    logger.info(`${req.method} ${url.pathname}`);

    if (req.method === "GET" && url.pathname === "/health") {
      return sendJson(res, 200, { status: "ok", tasks: tasks.length });
    }

    if (req.method === "GET" && url.pathname === "/api/tasks") {
      return sendJson(res, 200, tasks);
    }

    if (req.method === "POST" && url.pathname === "/api/tasks") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
      });
      req.on("end", () => {
        try {
          const payload = JSON.parse(body || "{}");
          const errors = validateTaskPayload(payload);
          if (errors.length > 0) {
            return sendJson(res, 400, { errors });
          }
          const task = {
            id: nextId++,
            title: payload.title.trim(),
            priority: payload.priority || "medium",
            done: false,
          };
          tasks.push(task);
          return sendJson(res, 201, task);
        } catch {
          return sendJson(res, 400, { errors: ["Invalid JSON payload."] });
        }
      });
      return;
    }

    return sendJson(res, 404, { error: "Route not found" });
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT || 4000);
  createApp().listen(port, () => {
    logger.info(`Workshop server listening on http://localhost:${port}`);
  });
}
