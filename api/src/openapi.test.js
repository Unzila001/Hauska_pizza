import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openApiDocument } from "./openapi.js";

const httpMethods = new Set([
  "get",
  "post",
  "put",
  "patch",
  "delete",
  "options",
  "head",
]);

function operations() {
  return Object.entries(openApiDocument.paths).flatMap(
    ([path, pathItem]) =>
      Object.entries(pathItem)
        .filter(([method]) => httpMethods.has(method))
        .map(([method, operation]) => ({ method, path, operation })),
  );
}

function collectRefs(value, refs = new Set()) {
  if (!value || typeof value !== "object") return refs;

  if (typeof value.$ref === "string") {
    refs.add(value.$ref);
  }

  for (const child of Object.values(value)) {
    collectRefs(child, refs);
  }

  return refs;
}

describe("OpenAPI document", () => {
  it("defines a unique operationId for every operation", () => {
    const ids = operations().map(({ operation }) => operation.operationId);

    assert.equal(ids.every(Boolean), true);
    assert.equal(new Set(ids).size, ids.length);
  });

  it("gives every operation a tag and summary for navigation", () => {
    for (const { method, path, operation } of operations()) {
      assert.equal(
        Array.isArray(operation.tags) && operation.tags.length > 0,
        true,
        `${method} ${path} has no tag`,
      );
      assert.equal(
        Boolean(operation.summary),
        true,
        `${method} ${path} has no summary`,
      );
    }
  });

  it("only references components that exist", () => {
    const missing = [...collectRefs(openApiDocument)].filter((reference) => {
      const match = /^#\/components\/([^/]+)\/(.+)$/.exec(reference);

      if (!match) return true;

      return !openApiDocument.components?.[match[1]]?.[match[2]];
    });

    assert.deepEqual(missing, []);
  });
});
