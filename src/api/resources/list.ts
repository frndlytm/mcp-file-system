import fs from "fs/promises";
import { Dirent } from "fs";
import path from "path";
import { pathToFileURL } from "url";
import mime from "mime";

import { Query } from "@frndly/mcp/server/handlers/Query.js";
import { ListResourcesRequest, Resource } from "@frndly/mcp/types/index.js";

const { compare } = Intl.Collator("en", { sensitivity: "base" });

export default Query({
  proto: "resources/list",
  call: async ({ root, cursor }: ListResourcesRequest) => {
    return fs
      .readdir(root!, { withFileTypes: true })
      .then((entries: Dirent[]) => {
        // Transform Dirents into Resources with URI and MIME type
        const resources: Resource[] = entries.map((entry: Dirent) => {
          const fullPath = path.join(root!, entry.parentPath, entry.name);
          const uri = pathToFileURL(fullPath).href;
          return entry.isDirectory()
            ? // Use inode/directory MIME type for directories
              { name: entry.name, uri, mimeType: "inode/directory" }
            : // Infer mime-type from file extension
              { name: entry.name, uri, mimeType: mime.lookup(entry.name) };
        });

        // Sort resources by URI and paginate based on cursor
        resources.sort((a, b) => compare(a.uri, b.uri));

        // Find the index of the first resource that comes after the cursor
        const startIndex = resources.findIndex(
          (r) => compare(r.uri, cursor ?? "") > 0,
        );

        return {
          nextCursor: resources.at(startIndex + 99)?.uri,
          resources: resources.slice(startIndex, startIndex + 100),
        };
      });
  },
});
