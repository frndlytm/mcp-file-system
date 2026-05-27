import path from "node:path";
import express from "express";
import ViteExpress from "vite-express";
import Server from "@frndly/mcp/server/server.js";

const app = express();
const server = await Server.init({ api: path.resolve(".", "api") });
ViteExpress.bind(app, server);
