import { Query } from "@frndly/mcp/handlers/Query.js";

export default Query({
  proto: "resources/schemas",
  call: async () => {
    return Promise.resolve({
      schemas: [
        {
          type: "object" as const,
          title: "User",
          description: "A user",
          required: ["id", "name", "email"],
          additionalProperties: false,
          properties: {
            id: { type: "integer" as const },
            name: { type: "string" as const },
            email: { type: "string" as const },
          },
        },
      ],
    });
  },
});
