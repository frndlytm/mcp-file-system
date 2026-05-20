import { Query } from "@frndly/mcp/handlers/Query.js";

export default Query({
  proto: "resources/read",
  call: async (_params) => {
    // TODO: implement resource read
    return Promise.resolve({ contents: [] });
  },
});
