import { useState, type FormEvent } from "react";
import { api, problem } from "@/services/api";
import { card, Empty, field, Page, useApi } from "../Hiring/parts";

type Education = { institution: string; degree: string; fieldOfStudy?: string; startDate?: string; endDate?: string };
type Experience = { company: string; position: string; startDate?: string; endDate?: string; responsibilities?: string };
type Record_ = { education: Education[]; workExperience: Experience[]; skills: string[] };

const years = (from?: string, to?: string) =>
  from ? `${new Date(from).getFullYear()} to ${to ? new Date(to).getFullYear() : "today"}` : "";

const primary = "rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white dark:bg-gray-100 dark:text-gray-900";

const Remove = ({ what, onClick }: { what: string; onClick: () => void }) => (
  <button type="button" className="text-sm text-red-700 underline" aria-label={`Remove ${what}`} onClick={onClick}>
    Remove
  </button>
);

/** The values of a submitted form, without the fields left blank. */
function entries(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  return Object.fromEntries([...new FormData(event.currentTarget)].filter(([, value]) => value !== ""));
}

/** What a candidate tells recruiters about themselves. */
export default function CandidateInformation() {
  const { data, error, reload } = useApi<Record_>("/Candidates/me");
  const [failure, setFailure] = useState("");

  const save = (changes: Partial<Record_>) =>
    api.put("/Candidates/me", changes).then(
      () => { setFailure(""); return reload(); },
      (reason) => setFailure(problem(reason)),
    );

  const add = (list: "education" | "workExperience") => (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    save({ [list]: [...data![list], entries(event)] }).then(() => form.reset());
  };
  const without = <T,>(items: T[], index: number) => items.filter((_, i) => i !== index);

  return (
    <Page title="My experience" intro="Recruiters see this next to your applications." error={failure || error} loading={!data}>
      {data && (
        <div className="space-y-8">
          <section aria-labelledby="skills" className="space-y-3">
            <h2 id="skills" className="text-lg font-semibold">Skills</h2>
            <ul className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <li key={skill} className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-900">
                  {skill}
                  <button type="button" aria-label={`Remove ${skill}`} onClick={() => save({ skills: without(data.skills, index) })}>×</button>
                </li>
              ))}
            </ul>
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                const form = event.currentTarget;
                const skill = String(entries(event).skill ?? "").trim();
                if (skill && !data.skills.includes(skill)) save({ skills: [...data.skills, skill] }).then(() => form.reset());
              }}
            >
              <input name="skill" required maxLength={40} aria-label="New skill" placeholder="Java, Docker, Figma…" className={field} />
              <button className={primary}>Add skill</button>
            </form>
          </section>

          <section aria-labelledby="experience" className="space-y-3">
            <h2 id="experience" className="text-lg font-semibold">Work experience</h2>
            {data.workExperience.length === 0 && <Empty>No experience added yet.</Empty>}
            {data.workExperience.map((job, index) => (
              <article key={index} className={`${card} flex items-start justify-between gap-4`}>
                <div>
                  <h3 className="font-semibold">{job.position} at {job.company}</h3>
                  <p className="text-sm text-gray-500">{years(job.startDate, job.endDate)}</p>
                  {job.responsibilities && <p className="mt-1 text-sm">{job.responsibilities}</p>}
                </div>
                <Remove what={job.position} onClick={() => save({ workExperience: without(data.workExperience, index) })} />
              </article>
            ))}
            <form onSubmit={add("workExperience")} className="grid gap-2 sm:grid-cols-2">
              <input name="position" required aria-label="Position" placeholder="Position" className={field} />
              <input name="company" required aria-label="Company" placeholder="Company" className={field} />
              <label className="text-sm">From<input name="startDate" type="date" required className={`${field} w-full`} /></label>
              <label className="text-sm">To (empty if current)<input name="endDate" type="date" className={`${field} w-full`} /></label>
              <input name="responsibilities" aria-label="What you did" placeholder="What you did" className={`${field} sm:col-span-2`} />
              <button className={`${primary} justify-self-start`}>Add experience</button>
            </form>
          </section>

          <section aria-labelledby="education" className="space-y-3">
            <h2 id="education" className="text-lg font-semibold">Education</h2>
            {data.education.length === 0 && <Empty>No education added yet.</Empty>}
            {data.education.map((school, index) => (
              <article key={index} className={`${card} flex items-start justify-between gap-4`}>
                <div>
                  <h3 className="font-semibold">{school.institution}</h3>
                  <p className="text-sm">{[school.degree, school.fieldOfStudy].filter(Boolean).join(", ")}</p>
                  <p className="text-sm text-gray-500">{years(school.startDate, school.endDate)}</p>
                </div>
                <Remove what={school.institution} onClick={() => save({ education: without(data.education, index) })} />
              </article>
            ))}
            <form onSubmit={add("education")} className="grid gap-2 sm:grid-cols-2">
              <input name="institution" required aria-label="School" placeholder="School" className={field} />
              <input name="degree" required aria-label="Degree" placeholder="Degree" className={field} />
              <input name="fieldOfStudy" aria-label="Field of study" placeholder="Field of study" className={`${field} sm:col-span-2`} />
              <label className="text-sm">From<input name="startDate" type="date" required className={`${field} w-full`} /></label>
              <label className="text-sm">To (empty if current)<input name="endDate" type="date" className={`${field} w-full`} /></label>
              <button className={`${primary} justify-self-start`}>Add education</button>
            </form>
          </section>
        </div>
      )}
    </Page>
  );
}
