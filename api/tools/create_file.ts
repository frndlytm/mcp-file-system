import fs from "fs/promises";
import { z } from "zod";

import { ReasonPhrases } from "@frndlym/mcp/errors.js";
import { Tool } from "@frndlym/mcp/handlers/Tool.js";

const inputSchema = z
  .object({ uri: z.string(), content: z.string() })
  .meta({
    title: "Create File",
    description: "Create a new file with the specified content",
    tags: ["file"],
  });

const outputSchema = z
  .object({ ok: z.boolean(), error: z.string().optional() })
  .meta({
    title: "Create File",
    description: "Whether the file was created successfully?",
    tags: ["file"],
  });

type CreateFile = z.infer<typeof inputSchema>;

export default Tool({
  inputSchema,
  outputSchema,
  call: async ({ uri, content }: CreateFile) => {
    return fs
      .writeFile(uri, content)
      .then(() => ({ ok: true }))
      .catch((error: Error) => ({
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      }));
  },
});
