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

test("an application moves through stages, and only its owner is told", async () => {
  const job = await call(who.admin.token, "POST", "/Jobs", { title: "QA engineer", description: "Test things" });
  const jobId = job.body._id;
  await call(who.alice.token, "POST", `/Jobs/${jobId}/apply`);
  const all = (await call(who.admin.token, "GET", "/Applications")).body;
  const { candidateId } = all.find((a) => a.jobId === jobId && a.email === "alice@example.com");

  assert.equal((await call(who.alice.token, "GET", "/Applications")).status, 403);
  assert.equal((await call(who.alice.token, "PUT", `/Applications/${jobId}/${candidateId}`, { status: "hired" })).status, 403);
  assert.equal((await call(who.admin.token, "PUT", `/Applications/${jobId}/${candidateId}`, { status: "boss" })).status, 400);

  const past = { jobId, candidateId, at: "2020-01-01T10:00:00Z" };
  assert.equal((await call(who.admin.token, "POST", "/Interviews", past)).status, 400);
  const at = new Date(Date.now() + 86400000).toISOString();
  const booked = await call(who.admin.token, "POST", "/Interviews", { jobId, candidateId, at, mode: "video" });
  assert.equal(booked.status, 201);

  const mine = (await call(who.alice.token, "GET", "/Applications/mine")).body.find((a) => a.jobId === jobId);
  assert.equal(mine.status, "interview");
  assert.equal(mine.interview.mode, "video");
  assert.equal((await call(who.alice.token, "GET", "/Interviews")).body.length, 1);
  const stranger = await register("carol@example.com");
  assert.deepEqual((await call(stranger.token, "GET", "/Interviews")).body, []);
  assert.equal((await call(stranger.token, "GET", "/Notifications")).body.unread, 0);

  const inbox = (await call(who.alice.token, "GET", "/Notifications")).body;
  assert.equal(inbox.unread, 1);
  assert.match(inbox.items[0].message, /Interview for QA engineer/);
  await call(who.admin.token, "PATCH", `/Interviews/${booked.body.id}/cancel`);
  assert.equal((await call(who.alice.token, "GET", "/Notifications")).body.unread, 2);
  const read = await fetch(`${base}/Notifications/read`, { method: "POST", headers: { authorization: who.alice.token } });
  assert.equal(read.status, 204);
  assert.equal((await call(who.alice.token, "GET", "/Notifications")).body.unread, 0);
});

test("candidates keep their own profile, and cannot set their own status", async () => {
  const carol = await register("dina@example.com");
  const empty = await call(carol.token, "GET", "/Candidates/me");
  assert.equal(empty.status, 200);
  assert.deepEqual([empty.body.education, empty.body.workExperience, empty.body.skills], [[], [], []]);

  const saved = await call(carol.token, "PUT", "/Candidates/me", {
    education: [{ institution: "ESPRIT", degree: "Engineering" }],
    skills: ["Java", "Docker"],
    status: "hired",
    userId: who.alice.id,
  });
  assert.equal(saved.status, 200);
  assert.equal(saved.body.status, "new");
  assert.equal(saved.body.userId, carol.id);
  assert.deepEqual(saved.body.skills, ["Java", "Docker"]);

  const again = await call(carol.token, "GET", "/Candidates/me");
  assert.equal(again.body.education[0].institution, "ESPRIT");
  const others = await call(who.alice.token, "GET", "/Candidates/me");
  assert.deepEqual(others.body.skills, []);
  assert.equal((await call(null, "GET", "/Candidates/me")).status, 401);
});

test("a signed-in user saves jobs for later, and only sees their own", async () => {
  const eve = await register("eve@example.com");
  const job = (await call(who.admin.token, "POST", "/Jobs", { title: "Designer", description: "Design things" })).body;
  assert.equal((await call(null, "PUT", `/Jobs/${job._id}/save`)).status, 401);
  assert.equal((await call(eve.token, "PUT", `/Jobs/${job._id}/save`)).status, 200);
  await call(eve.token, "PUT", `/Jobs/${job._id}/save`);
  assert.deepEqual((await call(eve.token, "GET", "/Jobs/saved")).body.map((j) => j.title), ["Designer"]);
  assert.deepEqual((await call(who.alice.token, "GET", "/Jobs/saved")).body, []);
  await call(eve.token, "DELETE", `/Jobs/${job._id}/save`);
  assert.deepEqual((await call(eve.token, "GET", "/Jobs/saved")).body, []);
});

test("a candidate's status is per application, one for each job they applied to", async () => {
  const fay = await register("fay@example.com");
  const [one, two] = await Promise.all(["Backend developer", "Frontend developer"].map(async (title) =>
    (await call(who.admin.token, "POST", "/Jobs", { title, description: title })).body._id));
  await call(fay.token, "POST", `/Jobs/${one}/apply`);
  await call(fay.token, "POST", `/Jobs/${two}/apply`);

  const listed = (await call(who.admin.token, "GET", "/Candidates")).body.find((c) => c.userId.email === "fay@example.com");
  await call(who.admin.token, "PUT", `/Applications/${one}/${listed._id}`, { status: "hired" });
  await call(who.admin.token, "PUT", `/Applications/${two}/${listed._id}`, { status: "rejected" });

  const stages = (candidate) => candidate.applications.map((a) => `${a.title}: ${a.status}`).sort();
  const expected = ["Backend developer: hired", "Frontend developer: rejected"];
  assert.deepEqual(stages((await call(who.admin.token, "GET", "/Candidates")).body.find((c) => c._id === listed._id)), expected);
  assert.deepEqual(stages((await call(fay.token, "GET", `/Candidates/${listed._id}`)).body), expected);
});
