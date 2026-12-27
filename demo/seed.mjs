// Fills an empty installation with sample data, through the public API.
const API = process.env.API_URL ?? "http://localhost:3010";
const PASSWORD = "Demo-pass-2026";

async function call(token, method, path, body) {
  const response = await fetch(API + path, {
    method,
    headers: { "content-type": "application/json", ...(token && { authorization: token }) },
    body: body && JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(`${method} ${path}: ${response.status} ${data.message}`);
  return data;
}

const login = (email, password) => call(null, "POST", "/Auth/login", { email, password });
const admin = (await login(process.env.ADMIN_EMAIL ?? "admin@example.com", process.env.ADMIN_PASSWORD ?? PASSWORD)).token;

if ((await call(null, "GET", "/Jobs")).length) {
  console.log("Jobs already exist; nothing to add.");
  process.exit(0);
}

const jobs = [];
for (const [title, location, type, salary, description] of [
  ["Full-stack developer", "Tunis", "full-time", 3200, "Build features across a React front end and a Node API."],
  ["DevOps engineer", "Sousse", "full-time", 3400, "Own the pipelines, the containers and the dashboards."],
  ["Data analyst", "Remote", "contract", 2800, "Turn product data into reports the team acts on."],
  ["QA engineer", "Sfax", "part-time", 1800, "Write the tests that let the team ship with confidence."],
]) {
  jobs.push(await call(admin, "POST", "/Jobs", { title, location, type, salary, description, requirements: "Two years of experience" }));
}

const people = [
  ["Amira", "Ben Salah", "Female", [0, 1]],
  ["Skander", "Gharbi", "Male", [0]],
  ["Nour", "Haddad", "Female", [1, 3]],
  ["Youssef", "Mansour", "Male", [2]],
  ["Lina", "Jaziri", "Female", [0, 2]],
];
for (const [firstName, lastName, gender, applied] of people) {
  const email = `${firstName.toLowerCase()}@example.com`;
  const { token } = await call(null, "POST", "/Auth/register", {
    email, password: PASSWORD, firstName, lastName, gender, dob: "1999-04-12",
  });
  for (const index of applied) await call(token, "POST", `/Jobs/${jobs[index]._id}/apply`);
  if (firstName === "Amira") {
    await call(token, "PUT", "/Candidates/me", {
      skills: ["React", "Node.js", "MongoDB", "Docker", "TypeScript"],
      workExperience: [{
        position: "Web developer intern", company: "Northwind Studio", startDate: "2025-02-01", endDate: "2025-08-31",
        responsibilities: "Built the booking screens and their API.",
      }],
      education: [{
        institution: "Example Engineering School", degree: "Engineering degree", fieldOfStudy: "Software engineering",
        startDate: "2021-09-01", endDate: "2025-06-30",
      }],
    });
  }
}

const applications = await call(admin, "GET", "/Applications");
const find = (name, title) => applications.find((a) => a.name.startsWith(name) && a.jobTitle === title);
const move = (a, status) => call(admin, "PUT", `/Applications/${a.jobId}/${a.candidateId}`, { status });
const interview = (a, days, hour, mode, notes) => {
  const at = new Date(Date.now() + days * 86400000);
  at.setUTCHours(hour, 0, 0, 0);
  return call(admin, "POST", "/Interviews", { jobId: a.jobId, candidateId: a.candidateId, at, mode, notes });
};

await move(find("Amira", "Full-stack developer"), "in review");
await interview(find("Amira", "Full-stack developer"), 3, 9, "video", "Bring a project you are proud of.");
await interview(find("Nour", "DevOps engineer"), 5, 13, "on-site", "Ask for the platform team at reception.");
await move(find("Skander", "Full-stack developer"), "rejected");
await move(find("Lina", "Data analyst"), "hired");
await move(find("Youssef", "Data analyst"), "in review");

console.log(`Added ${jobs.length} jobs and ${people.length} candidates. Sign in as amira@example.com with ${PASSWORD}.`);
