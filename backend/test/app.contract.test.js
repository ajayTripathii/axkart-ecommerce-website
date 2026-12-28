import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import app from "../src/app.js";

let server;
let base;

before(async () => {
  server = createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
});

test("root endpoint exposes the API service metadata", async () => {
  const response = await fetch(`${base}/`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ok: true,
    service: "AXKART API",
    health: "/api/health",
  });
});

test("health endpoint is available before database-dependent requests", async () => {
  const response = await fetch(`${base}/api/health`);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.ok(["connected", "disconnected"].includes(body.dbState));
});

test("unknown routes return a JSON 404 response", async () => {
  const response = await fetch(`${base}/api/does-not-exist`);
  assert.equal(response.status, 404);
  assert.match((await response.json()).error, /Route not found/);
});

test("admin routes reject unauthenticated requests", async () => {
  const response = await fetch(`${base}/api/admin/dashboard`);
  assert.equal(response.status, 401);
  assert.equal((await response.json()).error, "Authentication required.");
});
