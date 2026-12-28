import { card, Empty, STAGE_LABEL, useApi } from "@/FrontOffice/Hiring/parts";
import type { Application, Interview, Stage } from "@/services/api";

const STAGES: Stage[] = ["in review", "interview", "hired", "rejected"];

/** One series, so one hue; each bar carries its own label and value. */
export function Bars({ title, rows }: { title: string; rows: [string, number][] }) {
  const most = Math.max(1, ...rows.map(([, value]) => value));
  return (
    <section className={card}>
      <h2 className="mb-3 font-semibold">{title}</h2>
      <ul className="grid gap-2">
        {rows.map(([label, value]) => (
          <li key={label} className="grid grid-cols-[9rem_1fr_2rem] items-center gap-2 text-sm">
            <span className="truncate" title={label}>{label}</span>
            <span className="h-3 rounded-r bg-primary" style={{ width: `${(value / most) * 100}%` }} />
            <span className="text-right tabular-nums">{value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ReportDashboard() {
  const applications = useApi<Application[]>("/Applications");
  const interviews = useApi<Interview[]>("/Interviews");
  const list = applications.data ?? [];
  const byJob = [...new Set(list.map((a) => a.jobTitle))]
    .map((job): [string, number] => [job, list.filter((a) => a.jobTitle === job).length])
    .sort((a, b) => b[1] - a[1]);
  const hired = list.filter((a) => a.status === "hired").length;

  if (applications.error) return <p role="alert" className="p-4 text-red-700">{applications.error}</p>;
  if (!applications.data) return <p role="status" className="p-4 text-gray-500">Loading…</p>;
  if (!list.length) return <Empty>Reports appear once candidates apply.</Empty>;

  return (
    <div className="grid grid-cols-1 gap-4 py-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {([
          ["Applications", list.length],
          ["Interviews scheduled", interviews.data?.length ?? 0],
          ["Hired", `${hired} (${Math.round((hired / list.length) * 100)}%)`],
        ] as const).map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-3xl font-bold tabular-nums">{value}</p>
          </div>
        ))}
      </div>
      <Bars title="Where applications stand" rows={STAGES.map((s) => [STAGE_LABEL[s], list.filter((a) => a.status === s).length])} />
      <Bars title="Applications per job" rows={byJob} />
    </div>
  );
}
