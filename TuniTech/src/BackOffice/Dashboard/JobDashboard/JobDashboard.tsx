import { card, Empty, useApi } from "@/FrontOffice/Hiring/parts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Bars } from "../ReportDashboard/ReportDashboard";

interface Job {
  _id: string;
  title: string;
  priority?: "low" | "medium" | "high";
  status: "open" | "closed";
  type?: string;
  salary?: number;
  postedOn: string;
  candidatesApplied: unknown[];
}

const money = (value: number) => `$${Math.round(value).toLocaleString()}`;

/** The postings that are live now, counted from the API. */
export default function JobDashboard() {
  const { data: jobs, error, reload } = useApi<Job[]>("/Jobs");

  if (error)
    return (
      <div role="alert" className={card}>
        <p>{error}</p>
        <button type="button" className="mt-2 py-1 text-sm underline" onClick={reload}>Try again</button>
      </div>
    );
  if (!jobs) return <p role="status" className="py-4 text-muted-foreground">Loading jobs</p>;
  if (jobs.length === 0) return <Empty>No jobs are posted yet.</Empty>;

  const paid = jobs.filter((job) => typeof job.salary === "number");
  const stats: [string, string | number][] = [
    ["Total jobs", jobs.length],
    ["Open jobs", jobs.filter((job) => job.status === "open").length],
    ["High priority", jobs.filter((job) => job.priority === "high").length],
    ["Average salary", paid.length ? money(paid.reduce((sum, job) => sum + job.salary!, 0) / paid.length) : "Not set"],
  ];
  const byType = ["full-time", "part-time", "contract"].map(
    (type): [string, number] => [type, jobs.filter((job) => job.type === type).length],
  );
  const recent = [...jobs].sort((a, b) => b.postedOn.localeCompare(a.postedOn)).slice(0, 8);

  return (
    <div className="grid grid-cols-1 gap-4 py-4">
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className={card}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <Bars title="Jobs by type" rows={byType} />
      <section className={card}>
        <h2 className="mb-2 font-semibold">Recent job postings</h2>
        <Table className="max-sm:[&_tr>*:nth-child(2)]:hidden max-sm:[&_tr>*:nth-child(3)]:hidden max-sm:[&_tr>*:nth-child(4)]:hidden max-sm:[&_tr>*]:px-2">
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Posted</TableHead>
              <TableHead className="text-right">Salary</TableHead>
              <TableHead className="text-right">Applicants</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recent.map((job) => (
              <TableRow key={job._id}>
                <TableCell className="font-medium">{job.title}</TableCell>
                <TableCell className="capitalize">{job.status}</TableCell>
                <TableCell className="capitalize">{job.priority ?? "Not set"}</TableCell>
                <TableCell>{new Date(job.postedOn).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">{job.salary === undefined ? "Not set" : money(job.salary)}</TableCell>
                <TableCell className="text-right">{job.candidatesApplied.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </div>
  );
}
