import path from "path";
import fs from "fs/promises";
import mime from "mime";

import { Query } from "@frndly/mcp/server/handlers/Query.js";
import { ReadResourceRequest } from "@frndly/mcp/types/Protocol.js";

export default Query({
  proto: "resources/read",
  call: async ({ uri }: ReadResourceRequest) => {
    const p = path.fromFileURL(uri);
    const mimeType = mime.lookup(p) || "application/octet-stream";
    return fs
      .readFile(uri, { encoding: "utf-8" })
      .then((text) => ({ contents: [{ uri, mimeType, text }] }));
  },
});
