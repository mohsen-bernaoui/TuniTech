import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { api, problem, type Application, type Stage } from "@/services/api";
import { card, Empty, field, Page, STAGE_LABEL, StageBadge, useApi } from "./parts";

const COLUMNS: Stage[] = ["submitted", "in review", "interview", "hired", "rejected"];

export default function Pipeline() {
  const { data, error, reload } = useApi<Application[]>("/Applications");
  const [scheduling, setScheduling] = useState<Application | null>(null);
  const [failure, setFailure] = useState("");
  const [shown, setShown] = useState<Stage | "">("");

  const run = (request: Promise<unknown>) =>
    request.then(
      () => { setFailure(""); setScheduling(null); return reload(); },
      (e) => setFailure(problem(e)),
    );

  function schedule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    run(api.post("/Interviews", {
      jobId: scheduling!.jobId,
      candidateId: scheduling!.candidateId,
      at: new Date(String(form.get("at"))).toISOString(),
      mode: form.get("mode"),
      notes: form.get("notes"),
    }));
  }

  const list = data?.filter((a) => !shown || a.status === shown) ?? [];
  return (
    <Page title="Applications" intro="Move candidates forward. They are told about every change." error={error || failure} loading={!data}>
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-5" role="group" aria-label="Filter by stage">
        {COLUMNS.map((stage) => (
          <button key={stage} type="button" aria-pressed={shown === stage} onClick={() => setShown(shown === stage ? "" : stage)}
            className={`${card} text-left ${shown === stage ? "ring-2 ring-gray-900 dark:ring-gray-100" : ""}`}>
            <strong className="block text-2xl tabular-nums">{data?.filter((a) => a.status === stage).length ?? 0}</strong>
            <span className="text-sm text-gray-600 dark:text-gray-400">{STAGE_LABEL[stage]}</span>
          </button>
        ))}
      </div>
      {!list.length && <Empty>No application here.</Empty>}
      <ul className="grid gap-3">
        {list.map((a) => {
          const key = `${a.jobId}-${a.candidateId}`;
          const open = scheduling && `${scheduling.jobId}-${scheduling.candidateId}` === key;
          const closed = a.status === "hired" || a.status === "rejected";
          return (
            <li key={key} className={card}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{a.name}</p>
                  <p className="text-sm text-gray-500">{a.jobTitle} · {a.email}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StageBadge stage={a.status} />
                  <select aria-label={`Stage for ${a.name}, ${a.jobTitle}`} className={field} value=""
                    onChange={(e) => run(api.put(`/Applications/${a.jobId}/${a.candidateId}`, { status: e.target.value }))}>
                    <option value="" disabled>Move to…</option>
                    {COLUMNS.filter((s) => s !== "submitted" && s !== a.status).map((s) => (
                      <option key={s} value={s}>{STAGE_LABEL[s]}</option>
                    ))}
                  </select>
                  {!closed && (
                    <Button variant="outline" aria-expanded={!!open} onClick={() => setScheduling(open ? null : a)}>
                      Schedule interview
                    </Button>
                  )}
                </div>
              </div>
              {open && (
                <form onSubmit={schedule} className="mt-4 flex flex-wrap items-end gap-3 border-t pt-4">
                  <label className="grid gap-1 text-sm">Date and time
                    <input className={field} type="datetime-local" name="at" required />
                  </label>
                  <label className="grid gap-1 text-sm">How
                    <select className={field} name="mode">
                      <option value="video">Video</option><option value="on-site">On site</option><option value="phone">Phone</option>
                    </select>
                  </label>
                  <label className="grid flex-1 gap-1 text-sm">Note for the candidate
                    <input className={field} name="notes" maxLength={500} />
                  </label>
                  <Button type="submit">Send invitation</Button>
                </form>
              )}
            </li>
          );
        })}
      </ul>
    </Page>
  );
}
