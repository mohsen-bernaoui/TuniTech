import React, { useState, useEffect } from "react";
import jobService from "@/services/Job/JobServices";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, Navigate } from "react-router-dom";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

function JobOffer() {
  const [searchTerm, setSearchTerm] = useState("");
  const [jobs, setJobs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true); // Track loading state
  const [isDialogOpen, setIsDialogOpen] = useState(false); // To manage dialog visibility
  const [dialogMessage, setDialogMessage] = useState(""); // To set dynamic message in dialog
  const itemsPerPage = 2;
  const nagivate = Navigate;
  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true); // Set loading state to true while fetching
      try {
        const data = await jobService.getJobs();
        setJobs(data);
      } catch (error) {
        console.error("Failed to fetch jobs", error);
      } finally {
        setIsLoading(false); // Set loading state to false once data is fetched
      }
    };
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const numberOfCandidates = (job) => job.candidatesApplied.length;

  // Calculate jobs for the current page
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);

  // Calculate total pages
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Handle apply function
  const handleApply = async (id) => {
    try {
      const response = await jobService.applyForJob(id); // Call API to apply for job
      if (response.message === "You have already applied for this job") {
        setDialogMessage(response.message); // Show message if already applied
      } else {
        setDialogMessage("You have successfully applied for this job!"); // Success message
      }
      setIsDialogOpen(true);
    } catch (err) {
      setDialogMessage("Failed to apply for this job. Please try again later."); // Error message
      setIsDialogOpen(true);
      navigate("/login"); // Redirect to login page if not logged in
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
    <div className="container mx-auto p-4 mt-5">
      <h1 className="text-3xl font-bold mb-6">Job Offers</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search jobs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      {/* Conditional Rendering: Show Skeleton Loader if Data is Loading */}
      {isLoading ? (
        jobSkeleton() // Show the skeleton loader
      ) : (
        <div className="space-y-4">
          {currentJobs.map((job) => (
            <div key={job._id} className="border border-gray-200 rounded p-4">
              <h2 className="text-xl font-semibold">
                <Link
                  to={`/jobs/${job._id}`}
                  className="text-blue-600 hover:underline"
                >
                  {job.title}
                </Link>
              </h2>
              <div className="mt-2">
                <Badge
                  className="inline-block rounded-full px-3 py-1 text-sm mr-2"
                  variant={
                    job.priority === "low"
                      ? "secondary"
                      : job.priority === "high"
                      ? "destructive"
                      : "default"
                  }
                >
                  {job.priority}
                </Badge>
                <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2">
                  {job.location}
                </span>
                <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2">
                  ${job.salary.toLocaleString()}
                </span>
                <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700">
                  {job.type}
                </span>
              </div>
              <div className="mt-2 text-gray-700 inline-flex items-center">
                <span className="bg-green-400 rounded-full px-3 py-1">
                  Posted on: {new Date(job.postedOn).toLocaleDateString()}
                </span>
                <span className="mx-2">-</span>
                <span className="bg-red-400 rounded-full px-3 py-1">
                  Expires on:{" "}
                  {new Date(job.expirationDate).toLocaleDateString()}
                </span>
              </div>
              <p className="mt-2">{job.description}</p>
              <div className="mt-2">
                <span className="font-semibold">
                  Number of candidates applied:
                </span>{" "}
                {numberOfCandidates(job)}
              </div>
              <div className="mt-4">
                <Button
                  className="w-full sm:w-auto "
                  onClick={() => handleApply(job._id)} // Apply Now click
                >
                  Apply Now
                </Button>
                <Button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded ml-2">
                  Save Job
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      <div className="mt-6 flex justify-center">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, index) => (
              <PaginationItem key={index}>
                <PaginationLink
                  onClick={() => handlePageChange(index + 1)}
                  isActive={currentPage === index + 1}
                >
                  {index + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                onClick={() =>
                  handlePageChange(Math.min(currentPage + 1, totalPages))
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>

      {/* Alert Dialog for Success or Failure */}
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Application Status</AlertDialogTitle>
            <AlertDialogDescription>{dialogMessage}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIsDialogOpen(false)}>
              Close
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default JobOffer;
