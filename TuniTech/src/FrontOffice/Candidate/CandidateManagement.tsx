import { CandidateTable, useCandidates } from "./CandidateTable";

export default function CandidateManagement() {
  const state = useCandidates();
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-1 text-3xl font-bold">Candidates</h1>
      <p className="mb-6 text-muted-foreground">Everyone who applied, and where each application stands.</p>
      <CandidateTable {...state} />
    </div>
  );
}
