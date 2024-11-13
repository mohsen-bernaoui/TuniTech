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
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function JobDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating API call
    setTimeout(() => {
      setJobs([
        {
          id: 1,
          title: "Frontend Developer",
          priority: "high",
          status: "open",
          postedOn: "2023-05-01",
          salary: 80000,
          type: "full-time",
        },
        {
          id: 2,
          title: "Backend Engineer",
          priority: "medium",
          status: "open",
          postedOn: "2023-05-02",
          salary: 90000,
          type: "full-time",
        },
        {
          id: 3,
          title: "UI/UX Designer",
          priority: "low",
          status: "closed",
          postedOn: "2023-05-03",
          salary: 75000,
          type: "contract",
        },
        {
          id: 4,
          title: "DevOps Engineer",
          priority: "high",
          status: "open",
          postedOn: "2023-05-04",
          salary: 95000,
          type: "full-time",
        },
        {
          id: 5,
          title: "Data Scientist",
          priority: "medium",
          status: "open",
          postedOn: "2023-05-05",
          salary: 100000,
          type: "full-time",
        },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  const jobTrendData = [
    { name: "May 1", jobs: 1 },
    { name: "May 2", jobs: 2 },
    { name: "May 3", jobs: 3 },
    { name: "May 4", jobs: 4 },
    { name: "May 5", jobs: 5 },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="col-span-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
        <CardHeader>
          <CardTitle className="text-2xl">Job Market Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg">
            Explore job trends, priorities, and candidate applications over
            time.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? <Skeleton className="h-8 w-20" /> : jobs.length}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Open Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              jobs.filter((j) => j.status === "open").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            High Priority Jobs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              jobs.filter((j) => j.priority === "high").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Average Salary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              `$${Math.round(
                jobs.reduce((sum, job) => sum + job.salary, 0) / jobs.length
              ).toLocaleString()}`
            )}
          </div>
        </CardContent>
      </Card>
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Job Posting Trend</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-[300px] w-full" />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={jobTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="jobs"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Recent Job Postings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Posted On</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead>Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading
                ? Array(5)
                    .fill(0)
                    .map((_, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Skeleton className="h-4 w-[200px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                      </TableRow>
                    ))
                : jobs.map((job) => (
                    <TableRow key={job.id}>
                      <TableCell>{job.title}</TableCell>
                      <TableCell>{job.priority}</TableCell>
                      <TableCell>{job.status}</TableCell>
                      <TableCell>{job.postedOn}</TableCell>
                      <TableCell>${job.salary.toLocaleString()}</TableCell>
                      <TableCell>{job.type}</TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
