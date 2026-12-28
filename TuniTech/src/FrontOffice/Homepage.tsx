import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BellRing, ClipboardCheck, Search, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import jobService from "@/services/Job/JobServices";

type Job = { _id: string; title: string; location?: string; salary?: number; type?: string; archived?: boolean };

const STEPS = [
  { icon: Send, title: "Apply once", text: "Your profile, skills and experience travel with every application." },
  { icon: ClipboardCheck, title: "Follow each step", text: "See whether you are submitted, in review, invited or hired." },
  { icon: BellRing, title: "Get told", text: "A notification arrives when a recruiter moves you forward or books an interview." },
];

export default function HomePage() {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [failed, setFailed] = useState(false);
  const open = (jobs ?? []).filter((job) => !job.archived);

  useEffect(() => {
    jobService.getJobs().then(setJobs, () => setFailed(true));
  }, []);

  const search = (event: FormEvent) => {
    event.preventDefault();
    navigate(term.trim() ? `/jobs?q=${encodeURIComponent(term.trim())}` : "/jobs");
  };

  return (
    <div className="flex flex-col">
      <header className="bg-[hsl(226_45%_16%)] px-4 py-20 text-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Tech jobs in Tunisia, followed from application to offer
          </h1>
          <p className="max-w-xl text-lg text-white/80">
            Apply in a minute and see where every application stands.
          </p>
          <form onSubmit={search} role="search" className="flex max-w-xl flex-col gap-3 rounded-xl bg-white p-2 sm:flex-row">
            <Input
              aria-label="Job title"
              placeholder="Job title, for example DevOps"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              className="border-0 text-base text-slate-900 shadow-none"
            />
            <Button type="submit" size="lg" className="gap-2">
              <Search className="size-4" aria-hidden="true" />
              Search jobs
            </Button>
          </form>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 py-14">
        <section aria-labelledby="open-jobs" className="flex flex-col gap-5">
          <div className="flex items-end justify-between gap-4">
            <h2 id="open-jobs" className="text-2xl font-bold tracking-tight">Open positions</h2>
            <Link to="/jobs" className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              All jobs <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          {failed ? (
            <p className="text-muted-foreground" role="alert">Positions could not be loaded. Try again in a moment.</p>
          ) : jobs === null ? (
            <p className="text-muted-foreground" role="status">Loading positions</p>
          ) : open.length === 0 ? (
            <p className="text-muted-foreground">No position is open right now.</p>
          ) : (
            <ul className="divide-y overflow-hidden rounded-xl border bg-card">
              {open.slice(0, 5).map((job) => (
                <li key={job._id}>
                  <Link to={`/jobs/${job._id}`} className="flex flex-wrap items-center gap-x-6 gap-y-1 px-5 py-4 hover:bg-accent">
                    <span className="min-w-0 flex-1 text-lg font-semibold">{job.title}</span>
                    <span className="text-sm text-muted-foreground">
                      {[job.location, job.type].filter(Boolean).join(" · ")}
                    </span>
                    {job.salary != null && <span className="font-semibold tabular-nums">${job.salary.toLocaleString("en-US")}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="how" className="flex flex-col gap-5">
          <h2 id="how" className="text-2xl font-bold tracking-tight">How it works</h2>
          <ol className="grid gap-6 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col gap-2 border-t-2 border-primary pt-4">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
