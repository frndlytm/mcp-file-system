import path from "node:path";
import ViteExpress from "vite-express";
import Server from "@frndly/mcp/server.js";

const [app, server] = Server.init({ api: path.resolve(".", "api") });
ViteExpress.bind(app, server);
