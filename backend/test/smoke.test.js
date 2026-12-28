import test from "node:test";
import assert from "node:assert/strict";

const base = process.env.TEST_BASE_URL || "http://localhost:5001";

test("health endpoint reports a live API", async () => {
  const response = await fetch(`${base}/api/health`);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
});

test("public products endpoint returns paginated data", async () => {
  const response = await fetch(`${base}/api/products?limit=3&page=1`);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.ok(Array.isArray(body.products));
  assert.ok(body.products.length <= 3);
  assert.equal(body.page, 1);
});

test("admin API rejects unauthenticated access", async () => {
  const response = await fetch(`${base}/api/admin/dashboard`);
  assert.equal(response.status, 401);
});
