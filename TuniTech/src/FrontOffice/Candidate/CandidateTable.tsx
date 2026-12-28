import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Archive, Eye, Pencil, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StageBadge, STAGE_LABEL } from "@/FrontOffice/Hiring/parts";
import candidateServices from "@/services/Candidates/candidateServices";
import { problem, type CandidateRecord, type Stage } from "@/services/api";

export const fullName = (candidate: CandidateRecord) =>
  [candidate.userId?.firstName, candidate.userId?.lastName].filter(Boolean).join(" ") || "Unnamed candidate";

/** Every candidate with their applications. Loads once; reloads after an archive. */
export function useCandidates() {
  const [candidates, setCandidates] = useState<CandidateRecord[] | null>(null);
  const [error, setError] = useState("");
  const reload = useCallback(() => {
    candidateServices
      .getCandidates()
      .then((data: CandidateRecord[]) => { setCandidates(data); setError(""); })
      .catch((failure: unknown) => setError(problem(failure)));
  }, []);
  useEffect(reload, [reload]);
  return { candidates, error, reload };
}

export function CandidateTable({ candidates, error, reload }: ReturnType<typeof useCandidates>) {
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState<Stage | "none" | "">("");

  if (error) {
    return (
      <div role="alert" className="flex flex-col items-start gap-3">
        <p>{error}</p>
        <Button variant="outline" onClick={reload}>Try again</Button>
      </div>
    );
  }
  if (!candidates) {
    return (
      <div role="status" aria-label="Loading candidates" className="grid gap-2">
        {[0, 1, 2].map((row) => <Skeleton key={row} className="h-12 w-full" />)}
      </div>
    );
  }

  const term = search.trim().toLowerCase();
  const shown = candidates.filter((candidate) =>
    `${fullName(candidate)} ${candidate.userId?.email ?? ""}`.toLowerCase().includes(term) &&
    (!stage || (stage === "none" ? candidate.applications.length === 0 : candidate.applications.some((a) => a.status === stage))));

  const archive = async (candidate: CandidateRecord) => {
    if (!window.confirm(`Archive ${fullName(candidate)}? They will no longer appear in this list.`)) return;
    try {
      await candidateServices.archiveCandidate(candidate._id);
      reload();
    } catch (failure) {
      window.alert(problem(failure));
    }
  };

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <div className="relative sm:w-72">
          <Search aria-hidden="true" className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" aria-label="Search candidates by name or email" placeholder="Search name or email"
            value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8" />
        </div>
        <select aria-label="Filter by application stage" value={stage}
          onChange={(e) => setStage(e.target.value as Stage | "none" | "")}
          className="h-9 rounded-md border border-input bg-background px-3 text-sm">
          <option value="">All stages</option>
          {Object.entries(STAGE_LABEL).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          <option value="none">No applications</option>
        </select>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          {candidates.length === 0 ? "No candidates yet." : "No candidate matches that search and stage."}
        </p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader className="max-sm:sr-only">
              <TableRow>
                <TableHead>Candidate</TableHead>
                <TableHead>Applications</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((candidate) => (
                <TableRow key={candidate._id} className="max-sm:block max-sm:py-2">
                  <TableCell className="max-sm:block max-sm:py-1">
                    <p className="font-medium">{fullName(candidate)}</p>
                    <p className="break-all text-sm text-muted-foreground">
                      {[candidate.userId?.email, candidate.userId?.phone, candidate.userId?.address].filter(Boolean).join(" · ")}
                    </p>
                  </TableCell>
                  <TableCell className="max-sm:block max-sm:py-1">
                    {candidate.applications.length === 0 ? (
                      <span className="text-sm text-muted-foreground">None yet</span>
                    ) : (
                      <ul className="grid gap-1">
                        {candidate.applications.map((a) => (
                          <li key={a.jobId} className="flex flex-wrap items-center gap-2 text-sm">
                            <span>{a.title}</span>
                            <StageBadge stage={a.status} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </TableCell>
                  <TableCell className="max-sm:block max-sm:py-1">
                    <div className="flex gap-2 sm:justify-end">
                      <Button variant="outline" size="icon" asChild>
                        <Link to={`/candidates/${candidate._id}`} aria-label={`View ${fullName(candidate)}`}><Eye className="h-4 w-4" /></Link>
                      </Button>
                      <Button variant="outline" size="icon" asChild>
                        <Link to={`/candidates/${candidate._id}/edit`} aria-label={`Edit ${fullName(candidate)}`}><Pencil className="h-4 w-4" /></Link>
                      </Button>
                      <Button variant="outline" size="icon" aria-label={`Archive ${fullName(candidate)}`} onClick={() => archive(candidate)}>
                        <Archive className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
}
