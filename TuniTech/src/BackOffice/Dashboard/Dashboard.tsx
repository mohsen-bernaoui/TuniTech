"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UserDashboard from "./UserDashboard/UserDashboard";
import ReportDashboard from "./ReportDashboard/ReportDashboard";
import JobDashboard from "./JobDashboard/JobDashboard";
import CandidateDashboard from "./CandidateDashboard/CandidateDashboard";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("users");

  return (
    <div className="container mx-auto p-4 sm:p-6">
      <h1 className="mb-6 text-3xl font-bold">Admin Dashboard</h1>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="reports">Hiring</TabsTrigger>
          <TabsTrigger value="jobs">Jobs</TabsTrigger>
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
        <TabsContent value="candidates">
          <CandidateDashboard />
        </TabsContent>
      </Tabs>
    </div>
  );
}
