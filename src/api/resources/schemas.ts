import fs from "fs/promises";
import { Query } from "@frndly/mcp/server/handlers/Query.js";

export default Query({
  proto: "resources/schemas",
  call: async () => {
    return Promise.resolve({ schemas: [{}] });
  },
});
