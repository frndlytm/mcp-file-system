import { Query } from "@frndly/mcp/handlers/Query.js";

export default Query({
  proto: "resources/metadata",
  call: async (params) => {
    // TODO: implement resource metadata retrieval
    return Promise.resolve({
      uri: (params as { uri: string }).uri,
      metadata: {},
    });
  },
});
