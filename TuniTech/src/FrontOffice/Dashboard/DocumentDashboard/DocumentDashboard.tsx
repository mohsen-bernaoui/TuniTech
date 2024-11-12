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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

export default function DocumentDashboard() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating API call
    setTimeout(() => {
      setDocuments([
        { id: 1, type: "resume", status: "verified", uploadedAt: "2023-05-01" },
        {
          id: 2,
          type: "cover letter",
          status: "submitted",
          uploadedAt: "2023-05-02",
        },
        {
          id: 3,
          type: "certificate",
          status: "rejected",
          uploadedAt: "2023-05-03",
        },
        { id: 4, type: "resume", status: "verified", uploadedAt: "2023-05-04" },
        {
          id: 5,
          type: "cover letter",
          status: "submitted",
          uploadedAt: "2023-05-05",
        },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  const documentTypeData = [
    {
      subject: "Resume",
      A: documents.filter((d) => d.type === "resume").length,
      fullMark: 10,
    },
    {
      subject: "Cover Letter",
      A: documents.filter((d) => d.type === "cover letter").length,
      fullMark: 10,
    },
    {
      subject: "Certificate",
      A: documents.filter((d) => d.type === "certificate").length,
      fullMark: 10,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card className="col-span-full bg-gradient-to-r from-pink-500 to-purple-500 text-white">
        <CardHeader>
          <CardTitle className="text-2xl">
            Document Management Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg">
            Analyze document types, statuses, and processing efficiency.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? <Skeleton className="h-8 w-20" /> : documents.length}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Verified Documents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              documents.filter((d) => d.status === "verified").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Pending Documents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              documents.filter((d) => d.status === "submitted").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card className="col-span-full md:col-span-2 lg:col-span-2">
        <CardHeader>
          <CardTitle>Document Type Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-[300px] w-full" />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart
                cx="50%"
                cy="50%"
                outerRadius="80%"
                data={documentTypeData}
              >
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis />
                <Radar
                  name="Documents"
                  dataKey="A"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Recent Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Uploaded At</TableHead>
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
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                      </TableRow>
                    ))
                : documents.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell>{doc.type}</TableCell>
                      <TableCell>{doc.status}</TableCell>
                      <TableCell>{doc.uploadedAt}</TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
