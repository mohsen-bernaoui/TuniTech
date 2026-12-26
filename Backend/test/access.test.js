// Needs MongoDB: MONGO_URI, or mongodb://127.0.0.1:27017/tunitech-test.
const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");

process.env.JWT_SECRET = "test-secret";
const app = require("../app");
const User = require("../src/models/User");

let server;
let base;
const who = {};

async function call(token, method, path, body) {
  const response = await fetch(base + path, {
    method,
    headers: { "content-type": "application/json", ...(token && { authorization: token }) },
    body: body && JSON.stringify(body),
  });
  return { status: response.status, body: await response.json() };
}

async function register(email) {
  const { body } = await call(null, "POST", "/Auth/register", {
    email,
    password: "long-enough-1",
    firstName: "Test",
    lastName: "Person",
    dob: "1999-01-01",
    gender: "Female",
    role: "Admin",
  });
  const user = await User.findOne({ email });
  return { token: body.token, id: String(user._id) };
}

test.before(async () => {
  await mongoose.connect(process.env.MONGO_URI ?? "mongodb://127.0.0.1:27017/tunitech-test");
  await mongoose.connection.dropDatabase();
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}`;
  who.alice = await register("alice@example.com");
  who.bob = await register("bob@example.com");
  who.admin = await register("boss@example.com");
  await User.updateOne({ _id: who.admin.id }, { role: "Admin" });
});

test.after(async () => {
  server.close();
  await mongoose.disconnect();
});

test("signing up cannot make an administrator", async () => {
  assert.equal((await User.findById(who.alice.id)).role, "User");
});

test("people read and change only their own account", async () => {
  assert.equal((await call(who.alice.token, "GET", `/Users/${who.bob.id}`)).status, 403);
  assert.equal((await call(who.alice.token, "PUT", `/Users/${who.bob.id}`, { firstName: "Hacked" })).status, 403);
  const own = await call(who.alice.token, "PUT", `/Users/${who.alice.id}`, { firstName: "Alice", role: "Admin" });
  assert.equal(own.status, 200);
  assert.equal(own.body.role, "User");
  assert.equal(own.body.password, undefined);
});

test("lists of people are for administrators, without password hashes", async () => {
  assert.equal((await call(who.alice.token, "GET", "/Users/all")).status, 403);
  assert.equal((await call(who.alice.token, "GET", "/Candidates")).status, 403);
  assert.equal((await call(null, "GET", "/Candidates")).status, 401);
  const all = await call(who.admin.token, "GET", "/Users/all");
  assert.equal(all.status, 200);
  assert.ok(!JSON.stringify(all.body).includes("$2"));
});

test("only an administrator posts jobs; applying works once and keeps their role", async () => {
  const job = { title: "Java developer", description: "Spring Boot", type: "full-time" };
  assert.equal((await call(who.alice.token, "POST", "/Jobs", job)).status, 403);
  const created = await call(who.admin.token, "POST", "/Jobs", job);
  assert.equal(created.status, 201);
  const id = created.body._id;

  assert.equal((await call(who.alice.token, "POST", `/Jobs/${id}/apply`)).status, 200);
  assert.equal((await call(who.alice.token, "POST", `/Jobs/${id}/apply`)).status, 400);
  assert.equal((await call(who.alice.token, "GET", `/Jobs/${id}/applied`)).body.applied, true);
  assert.equal((await call(who.bob.token, "GET", `/Jobs/${id}/applied`)).body.applied, false);
  assert.equal((await call(who.admin.token, "POST", `/Jobs/${id}/apply`)).status, 200);
  assert.equal((await User.findById(who.admin.id)).role, "Admin");
  assert.ok(!JSON.stringify((await call(null, "GET", `/Jobs/${id}`)).body).includes("alice@"));

  const candidacy = (await call(who.admin.token, "GET", "/Candidates")).body.find((c) => c.userId.email === "alice@example.com");
  assert.equal((await call(who.bob.token, "GET", `/Candidates/${candidacy._id}`)).status, 403);
  assert.equal((await call(who.alice.token, "GET", `/Candidates/${candidacy._id}`)).status, 200);
  assert.equal((await call(who.admin.token, "PUT", `/Candidates/archive/${candidacy._id}`)).status, 200);
});

test("archived jobs can be listed", async () => {
  assert.equal((await call(who.admin.token, "GET", "/Jobs/archived")).status, 200);
});

test("an archived account loses access", async () => {
  assert.equal((await call(who.admin.token, "PATCH", `/Users/${who.bob.id}/archive`)).status, 200);
  assert.equal((await call(who.bob.token, "GET", "/Users/role")).status, 401);
});
