// What happens after someone applies: stages, interviews and telling the candidate.
const express = require("express");
const { isValidObjectId } = require("mongoose");
const Job = require("./models/Job");
const Candidate = require("./models/Candidate");
const Interview = require("./models/Interview");
const Notification = require("./models/Notification");
const { fail, signedIn, adminOnly } = require("./auth");

const STAGES = ["in review", "interview", "hired", "rejected"];
const MESSAGES = {
  "in review": (job) => `Your application for ${job} is being reviewed.`,
  interview: (job) => `You are invited to interview for ${job}.`,
  hired: (job) => `Good news: you were selected for ${job}.`,
  rejected: (job) => `Your application for ${job} was not retained.`,
};
const WHO = "email firstName lastName";

const id = (value) => (isValidObjectId(value) ? value : fail(400, "Invalid id"));
const mine = (req) => Candidate.findOne({ userId: req.user._id, archived: false });
const notify = (candidate, message) => Notification.create({ user: candidate.userId, message });

/** The job and candidate of an application, or 404 when that person never applied. */
async function application(jobId, candidateId) {
  const job = await Job.findOne({ _id: id(jobId), "candidatesApplied.candidate": id(candidateId) });
  const candidate = await Candidate.findById(candidateId);
  if (!job || !candidate) fail(404, "Application not found");
  return { job, candidate, entry: job.candidatesApplied.find((a) => a.candidate.equals(candidate._id)) };
}

async function moveTo(found, status) {
  const { job, candidate, entry } = found;
  if (entry.status === status) return false;
  await Job.updateOne({ _id: job._id, "candidatesApplied.candidate": candidate._id },
    { $set: { "candidatesApplied.$.status": status } });
  candidate.status = status;
  candidate.history.push({ status: `${status}: ${job.title}` });
  await candidate.save();
  return true;
}

const applications = express.Router();

applications.get("/mine", signedIn, async (req, res) => {
  const candidate = await mine(req);
  if (!candidate) return res.json([]);
  const [jobs, interviews] = await Promise.all([
    Job.find({ "candidatesApplied.candidate": candidate._id }).sort({ createdAt: -1 }),
    Interview.find({ candidate: candidate._id, status: "scheduled" }).sort({ at: 1 }),
  ]);
  res.json(jobs.map((job) => {
    const interview = interviews.find((i) => i.job.equals(job._id));
    return {
      jobId: job._id,
      title: job.title,
      location: job.location,
      type: job.type,
      status: job.candidatesApplied.find((a) => a.candidate.equals(candidate._id)).status,
      interview: interview ? { at: interview.at, mode: interview.mode, notes: interview.notes } : null,
    };
  }));
});

applications.get("/", adminOnly, async (req, res) => {
  const jobs = await Job.find({ archived: false, "candidatesApplied.0": { $exists: true } })
    .populate({ path: "candidatesApplied.candidate", populate: { path: "userId", select: WHO } });
  res.json(jobs.flatMap((job) =>
    job.candidatesApplied
      .filter((a) => a.candidate?.userId && !a.candidate.archived)
      .map((a) => ({
        jobId: job._id,
        jobTitle: job.title,
        candidateId: a.candidate._id,
        name: `${a.candidate.userId.firstName} ${a.candidate.userId.lastName}`,
        email: a.candidate.userId.email,
        status: a.status,
      }))));
});

applications.put("/:jobId/:candidateId", adminOnly, async (req, res) => {
  const status = req.body?.status;
  if (!STAGES.includes(status)) fail(400, "Unknown stage");
  const found = await application(req.params.jobId, req.params.candidateId);
  if (await moveTo(found, status)) await notify(found.candidate, MESSAGES[status](found.job.title));
  res.json({ status });
});

const interviews = express.Router();

interviews.get("/", signedIn, async (req, res) => {
  const filter = { status: "scheduled" };
  if (req.user.role !== "Admin") {
    const candidate = await mine(req);
    if (!candidate) return res.json([]);
    filter.candidate = candidate._id;
  }
  const list = await Interview.find(filter).sort({ at: 1 })
    .populate("job", "title location")
    .populate({ path: "candidate", select: "userId", populate: { path: "userId", select: WHO } });
  res.json(list.filter((i) => i.job && i.candidate?.userId).map((i) => ({
    id: i._id,
    at: i.at,
    mode: i.mode,
    notes: i.notes,
    jobTitle: i.job.title,
    name: `${i.candidate.userId.firstName} ${i.candidate.userId.lastName}`,
    email: i.candidate.userId.email,
  })));
});

const when = (date) => date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

interviews.post("/", adminOnly, async (req, res) => {
  const at = new Date(req.body?.at);
  if (Number.isNaN(at.getTime()) || at <= new Date()) fail(400, "Choose a time in the future");
  const found = await application(req.body.jobId, req.body.candidateId);
  if (["hired", "rejected"].includes(found.entry.status)) fail(400, "This application is closed");
  const interview = await Interview.create({
    job: found.job._id,
    candidate: found.candidate._id,
    at,
    mode: req.body.mode,
    notes: req.body.notes,
  });
  await moveTo(found, "interview");
  await notify(found.candidate, `Interview for ${found.job.title} on ${when(at)} UTC (${interview.mode}).`);
  res.status(201).json({ id: interview._id });
});

interviews.patch("/:id/cancel", adminOnly, async (req, res) => {
  const interview = await Interview.findOneAndUpdate(
    { _id: id(req.params.id), status: "scheduled" }, { status: "cancelled" }).populate("job", "title");
  if (!interview) fail(404, "Interview not found");
  const candidate = await Candidate.findById(interview.candidate);
  if (candidate) await notify(candidate, `The interview for ${interview.job.title} on ${when(interview.at)} UTC was cancelled.`);
  res.json({ status: "cancelled" });
});

const notifications = express.Router();

notifications.get("/", signedIn, async (req, res) => {
  const items = await Notification.find({ user: req.user._id }).sort({ createdAt: -1, _id: -1 }).limit(50);
  const unread = await Notification.countDocuments({ user: req.user._id, read: false });
  res.json({ unread, items: items.map((n) => ({ id: n._id, message: n.message, read: n.read, at: n.createdAt })) });
});

notifications.post("/read", signedIn, async (req, res) => {
  await Notification.updateMany({ user: req.user._id, read: false }, { read: true });
  res.status(204).end();
});

module.exports = { applications, interviews, notifications };
