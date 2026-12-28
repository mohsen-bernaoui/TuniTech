const express = require("express");
const bcrypt = require("bcryptjs");
const { isValidObjectId } = require("mongoose");
const User = require("./models/User");
const Job = require("./models/Job");
const Candidate = require("./models/Candidate");
const hiring = require("./hiring");
const { fail, startSession, userFrom, signedIn, adminOnly, sign } = require("./auth");

/** Copies only the named fields, so a request body can never set anything else. */
const pick = (body, fields) =>
  Object.fromEntries(fields.filter((f) => body?.[f] !== undefined).map((f) => [f, body[f]]));

const PERSON = ["firstName", "lastName", "dob", "gender", "phone", "address"];
const PROFILE = ["education", "workExperience", "skills", "socialLinks"];
const JOB = ["title", "description", "requirements", "salary", "priority", "location", "type", "expirationDate", "status"];

const id = (value) => (isValidObjectId(value) ? value : fail(400, "Invalid id"));
const found = (document, what) => document ?? fail(404, `${what} not found`);
const publicUser = (user) => {
  const { password, ...rest } = user.toObject();
  return rest;
};

// ---------- accounts ----------
const auth = express.Router();

auth.post("/register", async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== "string" || typeof password !== "string" || password.length < 8) {
    fail(400, "Email and a password of at least 8 characters are required");
  }
  if (await User.exists({ email: email.toLowerCase() })) fail(400, "User already exists");
  const user = await User.create({
    ...pick(req.body, PERSON),
    email: email.toLowerCase(),
    password: await bcrypt.hash(password, 12),
  });
  res.status(201).json({ token: startSession(res, user), message: "User created" });
});

auth.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== "string" || typeof password !== "string") fail(400, "Invalid email or password");
  const user = await User.findOne({ email: email.toLowerCase(), archived: false });
  if (!user || !(await bcrypt.compare(password, user.password))) fail(400, "Invalid email or password");
  res.json({ token: startSession(res, user), message: "Login successful" });
});

const refresh = async (req, res) => {
  const user = await userFrom(req.cookies.refreshToken);
  res.json({ token: sign(user, "1h") });
};
auth.route("/refreshToken").get(refresh).post(refresh);

auth.get("/logout", (req, res) => {
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out" });
});

// ---------- jobs ----------
const jobs = express.Router();

jobs.get("/", async (req, res) => res.json(await Job.find({ archived: false })));
// Before "/:id".
jobs.get("/saved", signedIn, async (req, res) => {
  res.json(await Job.find({ _id: { $in: req.user.savedJobs }, archived: false }));
});
const bookmark = (operator) => async (req, res) => {
  const job = found(await Job.findById(id(req.params.id)), "Job");
  await User.updateOne({ _id: req.user._id }, { [operator]: { savedJobs: job._id } });
  res.json({ message: "Saved jobs updated" });
};
jobs.route("/:id/save").put(signedIn, bookmark("$addToSet")).delete(signedIn, bookmark("$pull"));

// Before "/:id", or "archived" would be read as an id.
jobs.get("/archived", adminOnly, async (req, res) => res.json(await Job.find({ archived: true })));

jobs.get("/:id", async (req, res) => {
  res.json(found(await Job.findById(id(req.params.id)), "Job"));
});

jobs.post("/", adminOnly, async (req, res) => res.status(201).json(await Job.create(pick(req.body, JOB))));

const changeJob = async (req, changes) =>
  found(await Job.findByIdAndUpdate(id(req.params.id), changes, { new: true, runValidators: true }), "Job");

jobs.put("/:id", adminOnly, async (req, res) => res.json(await changeJob(req, pick(req.body, JOB))));
jobs.patch("/:id/archive", adminOnly, async (req, res) => {
  res.json({ message: "Job archived successfully", archivedJob: await changeJob(req, { archived: true }) });
});
jobs.patch("/:id/unarchive", adminOnly, async (req, res) => {
  res.json({ message: "Job restored successfully", archivedJob: await changeJob(req, { archived: false }) });
});

const myCandidacy = (req) => Candidate.findOne({ userId: req.user._id, archived: false });

jobs.post("/:id/apply", signedIn, async (req, res) => {
  const job = found(await Job.findOne({ _id: id(req.params.id), archived: false }), "Job");
  if (job.status === "closed") fail(400, "This job is closed");
  const candidate = (await myCandidacy(req)) ?? new Candidate({ userId: req.user._id });
  if (candidate.jobsApplied.some((applied) => applied.equals(job._id))) {
    fail(400, "You have already applied for this job");
  }
  candidate.jobsApplied.push(job._id);
  await candidate.save();
  await Job.updateOne({ _id: job._id }, { $push: { candidatesApplied: { candidate: candidate._id } } });
  // Only a plain user becomes a candidate; an administrator stays one.
  await User.updateOne({ _id: req.user._id, role: "User" }, { role: "Candidate" });
  res.json({ message: "Applied for job successfully" });
});

jobs.get("/:id/applied", signedIn, async (req, res) => {
  const candidate = await myCandidacy(req);
  res.json({ applied: Boolean(candidate?.jobsApplied.some((applied) => applied.equals(id(req.params.id)))) });
});

// ---------- candidates ----------
const candidates = express.Router();
const WHO = "email firstName lastName phone address";

candidates.post("/", signedIn, async (req, res) => {
  if (await myCandidacy(req)) fail(400, "You already have a candidate profile");
  res.status(201).json(await Candidate.create({ ...pick(req.body, PROFILE), userId: req.user._id }));
});

// A candidate has one stage per job applied to, and it is kept on the job.
async function withApplications(list) {
  const jobs = await Job.find({ "candidatesApplied.candidate": { $in: list.map((c) => c._id) } }, "title candidatesApplied");
  return list.map((candidate) => ({
    ...candidate.toJSON(),
    applications: jobs.flatMap((job) => job.candidatesApplied
      .filter((a) => a.candidate?.equals(candidate._id))
      .map((a) => ({ jobId: job._id, title: job.title, status: a.status }))),
  }));
}

candidates.get("/", adminOnly, async (req, res) => {
  res.json(await withApplications(await Candidate.find({ archived: false }).populate("userId", WHO)));
});

// Before "/:id". Anyone signed in has a profile to fill in; it is stored on the first save.
candidates.get("/me", signedIn, async (req, res) => {
  res.json((await myCandidacy(req)) ?? new Candidate({ userId: req.user._id }));
});
candidates.put("/me", signedIn, async (req, res) => {
  const candidate = (await myCandidacy(req)) ?? new Candidate({ userId: req.user._id });
  candidate.set(pick(req.body, PROFILE));
  res.json(await candidate.save());
});

candidates.get("/:id", signedIn, async (req, res) => {
  const candidate = found(await Candidate.findById(id(req.params.id)).populate("userId", WHO), "Candidate");
  if (req.user.role !== "Admin" && !candidate.userId?._id.equals(req.user._id)) fail(403, "Unauthorized");
  res.json((await withApplications([candidate]))[0]);
});

const changeCandidate = async (req, changes) =>
  found(
    await Candidate.findByIdAndUpdate(id(req.params.id), changes, { new: true, runValidators: true }),
    "Candidate",
  );

candidates.put("/archive/:id", adminOnly, async (req, res) => {
  res.json({ message: "Candidate archived", candidate: await changeCandidate(req, { archived: true }) });
});
candidates.put("/unarchive/:id", adminOnly, async (req, res) => {
  res.json({ message: "Candidate restored", candidate: await changeCandidate(req, { archived: false }) });
});
candidates.put("/:id", adminOnly, async (req, res) => {
  res.json(await changeCandidate(req, pick(req.body, [...PROFILE, "status"])));
});

// ---------- users ----------
const users = express.Router();

const selfOrAdmin = (req) => {
  if (req.user.role !== "Admin" && !req.user._id.equals(id(req.params.id))) fail(403, "Unauthorized");
};

users.get("/LoggedIn", async (req, res) => {
  res.json({ firstName: (await userFrom(req.cookies.refreshToken)).firstName });
});
users.get("/role", signedIn, (req, res) => res.json({ user: publicUser(req.user) }));
users.get("/all", adminOnly, async (req, res) => {
  res.json({ user: await User.find().select("-password") });
});
users.get("/:id", signedIn, async (req, res) => {
  selfOrAdmin(req);
  res.json({ user: publicUser(found(await User.findById(req.params.id), "User")) });
});
users.put("/:id", signedIn, async (req, res) => {
  selfOrAdmin(req);
  // Only an administrator can change a role.
  const fields = req.user.role === "Admin" ? [...PERSON, "role"] : PERSON;
  const user = found(
    await User.findByIdAndUpdate(req.params.id, pick(req.body, fields), { new: true, runValidators: true }),
    "User",
  );
  res.json(publicUser(user));
});

const setArchived = (archived, message) => async (req, res) => {
  if (req.user._id.equals(id(req.params.id))) fail(400, "You cannot archive your own account");
  const user = found(await User.findByIdAndUpdate(req.params.id, { archived }, { new: true }), "User");
  res.json({ message, user: publicUser(user) });
};
users.patch("/:id/archive", adminOnly, setArchived(true, "User archived successfully"));
users.patch("/:id/unarchive", adminOnly, setArchived(false, "User unarchived successfully"));

const router = express.Router();
router.use("/Auth", auth);
router.use("/Jobs", jobs);
router.use("/Candidates", candidates);
router.use("/Users", users);
router.use("/Applications", hiring.applications);
router.use("/Interviews", hiring.interviews);
router.use("/Notifications", hiring.notifications);
module.exports = router;
