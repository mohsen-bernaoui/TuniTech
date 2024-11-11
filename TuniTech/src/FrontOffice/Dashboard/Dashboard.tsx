"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import UserDashboard from "./UserDashboard/UserDashboard";
import ReportDashboard from "./ReportDashboard/ReportDashboard";
import JobDashboard from "./JobDashboard/JobDashboard";
import DocumentDashboard from "./DocumentDashboard/DocumentDashboard";
import CandidateDashboard from "./CandidateDashboard/CandidateDashboard";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("users");

  const handleDownload = () => {
    // Implement dashboard download logic here
    console.log("Downloading dashboard...");
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Advanced Research Dashboard</h1>
        <Button onClick={handleDownload}>
          <Download className="mr-2 h-4 w-4" /> Download Dashboard
        </Button>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="jobs">Jobs</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="candidates">Candidates</TabsTrigger>
        </TabsList>
        <TabsContent value="users">
          <UserDashboard />
        </TabsContent>
        <TabsContent value="reports">
          <ReportDashboard />
        </TabsContent>
        <TabsContent value="jobs">
          <JobDashboard />
        </TabsContent>
        <TabsContent value="documents">
          <DocumentDashboard />
        </TabsContent>
        <TabsContent value="candidates">
          <CandidateDashboard />
        </TabsContent>
      </Tabs>
    </div>
  );
}
