import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CartesianGrid, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from "recharts";
import { CandidateTable, useCandidates } from "@/FrontOffice/Candidate/CandidateTable";
import type { Stage } from "@/services/api";

export default function CandidateDashboard() {
  const state = useCandidates();
  const { candidates } = state;
  const at = (stage: Stage) => candidates?.filter((c) => c.applications.some((a) => a.status === stage)).length;
  const candidateScatterData = candidates?.map((c) => ({ x: c.applications.length, y: c.workExperience.length }));

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Candidates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{candidates ? candidates.length : <Skeleton className="h-8 w-20" />}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">With an application in review</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{candidates ? at("in review") : <Skeleton className="h-8 w-20" />}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">At interview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{candidates ? at("interview") : <Skeleton className="h-8 w-20" />}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Hired</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{candidates ? at("hired") : <Skeleton className="h-8 w-20" />}</div>
        </CardContent>
      </Card>
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Roles held against applications sent</CardTitle>
        </CardHeader>
        <CardContent>
          {!candidates ? (
            <Skeleton className="h-[300px] w-full" />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart
                margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
              >
                <CartesianGrid />
                <XAxis
                  type="number"
                  dataKey="x"
                  name="Applications"
                  allowDecimals={false}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="Roles held"
                  allowDecimals={false}
                />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter
                  name="Candidates"
                  data={candidateScatterData}
                  fill="hsl(var(--chart-1))"
                />
              </ScatterChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>All candidates</CardTitle>
        </CardHeader>
        <CardContent>
          <CandidateTable {...state} />
        </CardContent>
      </Card>
    </div>
  );
}
