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
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, Edit, Archive, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import candidateServices from "@/services/Candidates/candidateServices";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Link } from "react-router-dom";

export default function CandidateDashboard() {
  const [loading, setLoading] = useState(true);

  const [candidates, setCandidates] = useState([]);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [archiveFilter, setArchiveFilter] = useState("all");
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const loadCandidates = async () => {
    setLoading(true); // Set loading state to true while fetching
    try {
      const data = await candidateServices.getCandidates();
      setCandidates(data);
      setFilteredCandidates(data);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    } finally {
      setLoading(false); // Set loading state to false once data is fetched
    }
  };
  useEffect(() => {
    loadCandidates();
  }, []);

  useEffect(() => {
    const filtered = candidates.filter(
      (candidate) =>
        candidate.userId.email
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) &&
        (statusFilter === "all" || candidate.status === statusFilter)
    );
    setFilteredCandidates(filtered);
  }, [searchTerm, statusFilter, candidates]);

  const getStatusColor = (status) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800";
      case "in review":
        return "bg-yellow-100 text-yellow-800";
      case "interview":
        return "bg-purple-100 text-purple-800";
      case "hired":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const candidateScatterData = candidates?.map((c) => ({
    x: c.jobsApplied.length,
    y: c.workExperience.length,
    z: c.status,
  }));

  const handleViewDetails = (candidate) => {
    setSelectedCandidate(candidate);
  };

  const handleCandidateArchive = async (id) => {
    try {
      const resp = await candidateServices.archiveCandidate(id);
      console.log(resp.message);
      loadCandidates();
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    }
  };

  const handleCandidateUnArchive = async (id) => {
    try {
      const resp = await candidateServices.unarchiveCandidate(id);
      console.log(resp.message);
      loadCandidates();
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="col-span-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
        <CardHeader>
          <CardTitle className="text-2xl">
            Candidate Pipeline Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg">
            Track candidate progress, application trends, and hiring efficiency.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Total Candidates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? <Skeleton className="h-8 w-20" /> : candidates.length}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">In Review</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              candidates.filter((c) => c.status === "in review").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Interviewed</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              candidates.filter((c) => c.status === "interview").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Hired</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              candidates.filter((c) => c.status === "hired").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Candidate Experience vs. Applications</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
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
                  unit=" apps"
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="Experience"
                  unit=" years"
                />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter
                  name="Candidates"
                  data={candidateScatterData}
                  fill="#8884d8"
                />
              </ScatterChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Recent Candidates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search email domains..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select onValueChange={setStatusFilter} defaultValue="all">
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="in review">In Review</SelectItem>
                <SelectItem value="interview">Interview</SelectItem>
                <SelectItem value="hired">Hired</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select onValueChange={setArchiveFilter} defaultValue="all">
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Filter by archive" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Candidates</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
                <SelectItem value="non-archived">Non-Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                {" "}
                <TableRow>
                  {" "}
                  <TableHead className="w-[200px]">Name</TableHead>{" "}
                  <TableHead className="w-[200px]">Email</TableHead>{" "}
                  <TableHead className="w-[200px]">Phone</TableHead>{" "}
                  <TableHead className="w-[200px]">Address</TableHead>{" "}
                  <TableHead className="w-[150px]">Status</TableHead>{" "}
                  <TableHead className="text-right">Actions</TableHead>{" "}
                </TableRow>{" "}
              </TableHeader>
              <TableBody>
                {loading ? (
                  Array(5)
                    .fill(0)
                    .map((_, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Skeleton className="h-4 w-[200px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[200px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[200px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[200px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[150px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px] float-right" />
                        </TableCell>
                      </TableRow>
                    ))
                ) : (
                  // Render actual data here when not loading
                  <>
                    {filteredCandidates.map((candidate) => (
                      <TableRow key={candidate?._id}>
                        <TableCell className="font-medium">
                          {" "}
                          {candidate?.userId?.firstName +
                            " " +
                            candidate?.userId?.lastName || "N/A"}{" "}
                        </TableCell>{" "}
                        <TableCell>
                          {" "}
                          {candidate?.userId?.email || "N/A"}
                        </TableCell>{" "}
                        <TableCell>
                          {" "}
                          {candidate?.userId?.phone || "N/A"}
                        </TableCell>{" "}
                        <TableCell>
                          {" "}
                          {candidate?.userId?.address || "N/A"}{" "}
                        </TableCell>{" "}
                        <TableCell>
                          {" "}
                          <Badge
                            className={`${getStatusColor(candidate?.status)}`}
                          >
                            {" "}
                            {candidate?.status || "Unknown"}{" "}
                          </Badge>{" "}
                        </TableCell>{" "}
                        <TableCell className="text-right">
                          {" "}
                          <div className="flex justify-end space-x-2">
                            {" "}
                            <Link to={`/candidates/${candidate?._id}`}>
                              {" "}
                              <Button variant="outline" size="icon">
                                {" "}
                                <Eye className="h-4 w-4" />{" "}
                              </Button>{" "}
                            </Link>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  onClick={() =>
                                    handleViewDetails({
                                      name: "John Doe",
                                      email: "john@example.com",
                                    })
                                  }
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Candidate Details</DialogTitle>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                  <div>
                                    <h3 className="font-semibold">Name</h3>
                                    <p>{selectedCandidate?.name}</p>
                                  </div>
                                  <div>
                                    <h3 className="font-semibold">Email</h3>
                                    <p>{selectedCandidate?.email}</p>
                                  </div>
                                  {/* Add more candidate details here */}
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Link to={`/candidates/${candidate?._id}/edit`}>
                              {" "}
                              <Button variant="outline" size="icon">
                                {" "}
                                <Edit className="h-4 w-4" />{" "}
                              </Button>{" "}
                            </Link>{" "}
                            {!candidate?.archived ? (
                              <>
                                {" "}
                                <Button
                                  variant="outline"
                                  size="icon"
                                  onClick={() =>
                                    handleCandidateArchive(candidate?._id)
                                  }
                                  style={{ backgroundColor: "red" }}
                                >
                                  {" "}
                                  <Archive className="h-4 w-4" />{" "}
                                </Button>{" "}
                              </>
                            ) : (
                              <>
                                {" "}
                                <Button
                                  variant="outline"
                                  size="icon"
                                  onClick={() =>
                                    handleCandidateUnArchive(candidate?._id)
                                  }
                                  style={{ backgroundColor: "limegreen" }}
                                >
                                  {" "}
                                  <Archive className="h-4 w-4" />{" "}
                                </Button>{" "}
                              </>
                            )}{" "}
                          </div>{" "}
                        </TableCell>{" "}
                      </TableRow>
                    ))}
                  </>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
