import fs from "fs/promises";

import { Query } from "@frndly/mcp/server/handlers/Query.js";
import { ReadResourceRequest } from "@frndly/mcp/types/Protocol.js";

export default Query({
  proto: "resources/metadata",
  call: async ({ uri }: ReadResourceRequest) => {
    return fs.stat(uri).then((metadata) => ({ uri, metadata }));
  },
});
