import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api, problem, type Interview } from "@/services/api";
import { session } from "@/services/session";
import { card, dateTime, Empty, Page, useApi } from "./parts";

export default function Interviews() {
  const { data, error, reload } = useApi<Interview[]>("/Interviews");
  const [failure, setFailure] = useState("");
  const { admin } = session();

  const cancel = (id: string) =>
    api.patch(`/Interviews/${id}/cancel`).then(reload, (e) => setFailure(problem(e)));

  return (
    <Page title="Interviews" intro={admin ? "Everything that is scheduled." : "Your scheduled interviews."}
      error={error || failure} loading={!data}>
      {data && !data.length && <Empty>No interview is scheduled.</Empty>}
      <ul className="grid gap-3">
        {data?.map((i) => (
          <li key={i.id} className={`${card} flex flex-wrap items-center justify-between gap-3`}>
            <div>
              <p className="font-semibold">{dateTime(i.at)} · {i.mode}</p>
              <p className="text-sm text-gray-500">{i.jobTitle}{admin && ` · ${i.name} (${i.email})`}</p>
              {i.notes && <p className="text-sm">{i.notes}</p>}
            </div>
            {admin && <Button variant="outline" onClick={() => cancel(i.id)}>Cancel interview</Button>}
          </li>
        ))}
      </ul>
    </Page>
  );
}
