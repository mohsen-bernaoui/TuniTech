"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ReportDashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating API call
    setTimeout(() => {
      setReports([
        {
          id: 1,
          type: "weekly_summary",
          generatedAt: "2023-05-01",
          data: { metrics: { users: 100, jobs: 50 } },
        },
        {
          id: 2,
          type: "document_completion",
          generatedAt: "2023-05-02",
          data: { completed: 75, pending: 25 },
        },
        {
          id: 3,
          type: "job_placements",
          generatedAt: "2023-05-03",
          data: { placed: 30, open: 20 },
        },
        {
          id: 4,
          type: "weekly_summary",
          generatedAt: "2023-05-08",
          data: { metrics: { users: 120, jobs: 60 } },
        },
        {
          id: 5,
          type: "document_completion",
          generatedAt: "2023-05-09",
          data: { completed: 80, pending: 20 },
        },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  const reportTypeData = [
    {
      name: "Weekly Summary",
      count: reports.filter((r) => r.type === "weekly_summary").length,
    },
    {
      name: "Document Completion",
      count: reports.filter((r) => r.type === "document_completion").length,
    },
    {
      name: "Job Placements",
      count: reports.filter((r) => r.type === "job_placements").length,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card className="col-span-full bg-gradient-to-r from-green-400 to-blue-500 text-white">
        <CardHeader>
          <CardTitle className="text-2xl">Report Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg">
            Gain insights from various report types and track key metrics over
            time.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? <Skeleton className="h-8 w-20" /> : reports.length}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Weekly Summaries
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              reports.filter((r) => r.type === "weekly_summary").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Document Completions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              reports.filter((r) => r.type === "document_completion").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Report Types Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-[300px] w-full" />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={reportTypeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Generated At</TableHead>
                <TableHead>Key Metrics</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading
                ? Array(5)
                    .fill(0)
                    .map((_, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Skeleton className="h-4 w-[150px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[200px]" />
                        </TableCell>
                      </TableRow>
                    ))
                : reports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell>{report.type}</TableCell>
                      <TableCell>{report.generatedAt}</TableCell>
                      <TableCell>
                        {report.type === "weekly_summary" &&
                          `Users: ${report.data.metrics.users}, Jobs: ${report.data.metrics.jobs}`}
                        {report.type === "document_completion" &&
                          `Completed: ${report.data.completed}, Pending: ${report.data.pending}`}
                        {report.type === "job_placements" &&
                          `Placed: ${report.data.placed}, Open: ${report.data.open}`}
                      </TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
