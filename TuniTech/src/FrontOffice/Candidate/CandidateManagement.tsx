"use client";

import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, Edit, Archive, Search, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import candidateServices from "@/services/Candidates/candidateServices";

export default function CandidateManagement() {
  const [candidates, setCandidates] = useState([]);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true); // Track loading state

  useEffect(() => {
    const loadCandidates = async () => {
      setIsLoading(true); // Set loading state to true while fetching
      try {
        const data = await candidateServices.getCandidates();
        setCandidates(data);
        setFilteredCandidates(data);
      } catch (error) {
        console.error("Failed to fetch jobs", error);
      } finally {
        setIsLoading(false); // Set loading state to false once data is fetched
      }
    };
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

  // Skeleton loader while data is being fetched
  const jobSkeleton = () => (
    <div className="container mx-auto p-4 mt-5">
      <div className="space-y-4">
        {[...Array(2)].map((_, i) => (
          <Card key={i} className="border-none shadow-lg overflow-hidden">
            <CardHeader className="bg-gradient-to-r bg-gray-300">
              <Skeleton className="h-6 w-3/4 bg-gray-300" />
              <Skeleton className="h-4 w-1/2 mt-2 bg-gray-300" />
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <Skeleton className="h-6 w-3/4 bg-gray-300" />
                <Skeleton className="h-4 w-1/2 bg-gray-300" />
                <Skeleton className="h-4 w-1/3 bg-gray-300" />
                <Skeleton className="h-4 w-1/2 bg-gray-300" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="container mx-auto py-8 px-4">
      <Card className="w-full">
        <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <CardTitle className="text-2xl font-bold">
            Candidate Management
          </CardTitle>
        </CardHeader>
        {isLoading ? (
          jobSkeleton() // Show the skeleton loader
        ) : (
          <CardContent>
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search candidates..."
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
            </div>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[200px]">Name</TableHead>
                    <TableHead className="w-[200px]">Email</TableHead>
                    <TableHead className="w-[200px]">Phone</TableHead>
                    <TableHead className="w-[200px]">Address</TableHead>
                    <TableHead className="w-[150px]">Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCandidates.map((candidate) => (
                    <TableRow key={candidate?._id}>
                      <TableCell className="font-medium">
                        {candidate?.userId?.firstName +
                          " " +
                          candidate?.userId?.lastName || "N/A"}
                      </TableCell>
                      <TableCell>
                        {" "}
                        {candidate?.userId?.email || "N/A"}
                      </TableCell>
                      <TableCell>
                        {" "}
                        {candidate?.userId?.phone || "N/A"}
                      </TableCell>
                      <TableCell>
                        {" "}
                        {candidate?.userId?.address || "N/A"}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`${getStatusColor(candidate?.status)}`}
                        >
                          {candidate?.status || "Unknown"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button variant="outline" size="icon" asChild>
                            <Link to={`/candidates/${candidate?._id}`} aria-label={`View ${candidate?.userId?.firstName}`}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="outline" size="icon" asChild>
                            <Link to={`/candidates/${candidate?._id}/edit`} aria-label={`Edit ${candidate?.userId?.firstName}`}>
                              <Edit className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            aria-label={`Archive or restore ${candidate?.userId?.firstName}`}
                            onClick={() =>
                              console.log("Archive", candidate?._id)
                            }
                          >
                            <Archive className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
