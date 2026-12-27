import { Link } from "react-router-dom";
import type { MyApplication } from "@/services/api";
import { card, dateTime, Empty, Page, StageBadge, useApi } from "./parts";

export default function MyApplications() {
  const { data, error } = useApi<MyApplication[]>("/Applications/mine");
  return (
    <Page title="My applications" intro="Where each of your applications stands." error={error} loading={!data}>
      {data && !data.length && (
        <Empty>
          You have not applied yet. <Link className="underline" to="/jobs">Browse the job offers</Link>.
        </Empty>
      )}
      <ul className="grid gap-3">
        {data?.map((a) => (
          <li key={a.jobId} className={card}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Link to={`/jobs/${a.jobId}`} className="font-semibold underline-offset-4 hover:underline">{a.title}</Link>
                <p className="text-sm text-gray-500">{[a.location, a.type].filter(Boolean).join(" · ")}</p>
              </div>
              <StageBadge stage={a.status} />
            </div>
            {a.interview && (
              <p className="mt-3 rounded-md bg-blue-50 p-3 text-sm text-blue-900">
                Interview on {dateTime(a.interview.at)} ({a.interview.mode}){a.interview.notes && `. ${a.interview.notes}`}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Page>
  );
}
