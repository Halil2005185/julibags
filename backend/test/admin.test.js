import { after, before, beforeEach, mock, test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import express from "express";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";

// A small fake Strapi, so the tests don't need a real one.
let writes;
let failWrites;
const strapi = http.createServer((req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };
  req.resume();
  if (req.method === "GET") return send(200, { data: { images: [{ public_id: "old" }] } });
  if (failWrites) return send(500, {});
  writes.push(req.method);
  return send(200, { data: {} });
});

const listen = (server) =>
  new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(`http://127.0.0.1:${server.address().port}`));
  });

let app;
let base;
const destroy = mock.method(cloudinary.uploader, "destroy", async () => ({}));
const upload = mock.method(cloudinary.uploader, "upload", async () => ({
  secure_url: "https://img.test/new.png",
  public_id: "new",
}));

before(async () => {
  process.env.JWT_SECRET = "test-secret";
  process.env.STRAPI_API_TOKEN = "strapi-token";
  process.env.STRAPI_URL = await listen(strapi);
  const { default: router } = await import("../routes/adminProxy.js");
  app = http.createServer(express().use(express.json()).use("/api/admin", router));
  base = await listen(app);
});

after(() => {
  for (const server of [app, strapi]) {
    server.closeAllConnections();
    server.close();
  }
});

beforeEach(() => {
  writes = [];
  failWrites = false;
  destroy.mock.resetCalls();
  upload.mock.resetCalls();
});

const sign = (secret, options) => jwt.sign({ email: "admin@test.com" }, secret, options);
const admin = () => sign("test-secret");
// Sends the same multipart form as the admin panel.
const call = (method, path, token, { image = false } = {}) => {
  let body;
  if (method !== "DELETE") {
    body = new FormData();
    body.append("data", JSON.stringify({ name: "Bag" }));
    if (image) body.append("files.images", new Blob(["x"], { type: "image/png" }), "bag.png");
  }
  return fetch(`${base}/api/admin${path}`, {
    method,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body,
  });
};
const destroyed = () => destroy.mock.calls.map((c) => c.arguments[0]);

for (const [method, path] of [["POST", "/products"], ["PUT", "/products/p1"], ["DELETE", "/products/p1"]]) {
  test(`${method} ${path} needs a valid admin token`, async () => {
    assert.equal((await call(method, path, null, { image: true })).status, 401);
    assert.equal((await call(method, path, sign("wrong-secret"), { image: true })).status, 403);
    assert.equal((await call(method, path, sign("test-secret", { expiresIn: -1 }))).status, 403);
    assert.deepEqual(writes, []);
    assert.equal(upload.mock.callCount(), 0);
    assert.deepEqual(destroyed(), []);
  });
}

test("an admin can add a product with an image", async () => {
  assert.equal((await call("POST", "/products", admin(), { image: true })).status, 200);
  assert.deepEqual(writes, ["POST"]);
  assert.equal(upload.mock.callCount(), 1);
});

test("deleting a product also deletes its image", async () => {
  assert.equal((await call("DELETE", "/products/p1", admin())).status, 200);
  assert.deepEqual(writes, ["DELETE"]);
  assert.deepEqual(destroyed(), ["old"]);
});

test("a failed edit keeps the current images", async () => {
  failWrites = true;
  assert.equal((await call("PUT", "/products/p1", admin(), { image: true })).status, 500);
  assert.deepEqual(destroyed(), ["new"]);
});

test("a successful edit removes the replaced images", async () => {
  assert.equal((await call("PUT", "/products/p1", admin(), { image: true })).status, 200);
  assert.deepEqual(destroyed(), ["old"]);
});

test("an edit without a new image keeps the images", async () => {
  assert.equal((await call("PUT", "/products/p1", admin())).status, 200);
  assert.deepEqual(destroyed(), []);
});
