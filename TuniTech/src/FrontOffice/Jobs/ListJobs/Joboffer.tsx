"use client";

import React, { useState, useEffect } from "react";
import jobService from "@/services/Job/JobServices";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import LoginComponent from "@/FrontOffice/Auth/login";
import RegisterComponent from "@/FrontOffice/Auth/register";
import { SaveButton, useSavedJobs } from "../SaveButton";
import { session } from "@/services/session";

function JobOffer() {
  const [searchTerm, setSearchTerm] = useState("");
  const [jobs, setJobs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [dialogMessageColor, setDialogMessageColor] = useState("text-black");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [savedOnly, setSavedOnly] = useState(false);
  const { saved, toggle } = useSavedJobs();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [activeForm, setActiveForm] = useState("signin");
  const itemsPerPage = 6;

  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        const data = await jobService.getJobs();
        if (Array.isArray(data) && data.length > 0) {
          setJobs(
            data.sort((a, b) => new Date(b.postedOn) - new Date(a.postedOn))
          );
        }
      } catch (error) {
        console.error("Failed to fetch jobs", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesPriority =
      priorityFilter === "all" || job.priority === priorityFilter;
    const matchesType = typeFilter === "all" || job.type === typeFilter;
    const jobDate = new Date(job.postedOn);
    const matchesDateRange =
      (!startDate || jobDate >= startDate) && (!endDate || jobDate <= endDate);
    const matchesSaved = !savedOnly || saved.includes(job._id);
    return matchesSearch && matchesPriority && matchesType && matchesDateRange && matchesSaved;
  });

  const numberOfCandidates = (job) => job.candidatesApplied.length;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

const handleApply = async (id) => {
  if (!id) {
    console.error("Job ID is undefined.");
    setDialogMessage("Job ID is missing. Please try again later.");
    setDialogMessageColor("text-red-600");
    setIsDialogOpen(true);
    return;
  }
  const token = localStorage.getItem("token");
  if (!token) {
    setShowAuthModal(true);
    return;
  }
  try {
    const response = await jobService.applyForJob(id);
    setDialogMessage(response.message);
    setDialogMessageColor(
      response.message.includes("already applied")
        ? "text-red-600"
        : "text-black"
    );
    setIsDialogOpen(true);
  } catch (err) {
    setDialogMessage("Failed to apply for this job. Please try again.");
    setDialogMessageColor("text-red-600");
    setIsDialogOpen(true);
  }
};


  const jobSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(6)].map((_, i) => (
        <Card
          key={i}
          className="border border-gray-200 rounded overflow-hidden"
        >
          <CardHeader className="bg-gradient-to-r from-gray-200 to-gray-300 p-4">
            <Skeleton className="h-6 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-2 mb-2">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </CardContent>
          <CardFooter className="bg-gray-50 p-4 flex justify-between">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </CardFooter>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="container mx-auto p-4 mt-5">
      <h1 className="text-3xl font-bold mb-6">Job Offers</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div>
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            type="text"
            placeholder="Search jobs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="priority">Priority</Label>
          <Select onValueChange={setPriorityFilter} value={priorityFilter}>
            <SelectTrigger id="priority">
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="type">Job Type</Label>
          <Select onValueChange={setTypeFilter} value={typeFilter}>
            <SelectTrigger id="type">
              <SelectValue placeholder="Select job type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="full-time">Full-time</SelectItem>
              <SelectItem value="part-time">Part-time</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Date Range</Label>
          <div className="flex space-x-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-[140px] justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {startDate ? (
                    format(startDate, "PPP")
                  ) : (
                    <span>Start date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-[140px] justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {endDate ? format(endDate, "PPP") : <span>End date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      {session().signedIn && (
        <button
          type="button"
          aria-pressed={savedOnly}
          onClick={() => { setSavedOnly(!savedOnly); setCurrentPage(1); }}
          className={`mb-4 rounded-full border px-4 py-1 text-sm ${savedOnly ? "bg-blue-600 text-white" : ""}`}
        >
          Saved jobs ({saved.length})
        </button>
      )}
      {isLoading ? (
        jobSkeleton()
      ) : currentJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentJobs.map((job) => (
            <Card
              key={job._id}
              className="border border-gray-200 rounded rounded-2xl overflow-hidden shadow-lg"
            >
              <CardHeader className="bg-gradient-to-r from-blue-700 via-blue-500 to-gray-500 text-white ">
                <h2 className="text-xl font-semibold">
                  <Link to={`/jobs/${job._id}`} className="hover:underline">
                    {job.title}
                  </Link>
                </h2>
                <p className="text-sm">{job.company}</p>
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2 mb-2">
                  <Badge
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
                  <Badge variant="outline">{job.location}</Badge>
                  <Badge variant="outline">
                    ${job.salary.toLocaleString()}
                  </Badge>
                  <Badge variant="outline">{job.type}</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  Posted on: {new Date(job.postedOn).toLocaleDateString()} - 
                  Expires on:{" "}
                  {job.expirationDate ? new Date(job.expirationDate).toLocaleDateString() : "not set"}
                </p>
                <p className="text-sm mb-2">
                  {job.description.substring(0, 100)}...
                </p>
                <p className="text-sm font-semibold">
                  Candidates applied: {numberOfCandidates(job)}
                </p>
              </CardContent>
              <CardFooter className="bg-gray-50 p-4 flex justify-between">
                <Button onClick={() => handleApply(job._id)}>Apply Now</Button>
                <SaveButton saved={saved.includes(job._id)} onClick={() => toggle(job._id)} />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <p>No jobs found matching your criteria.</p>
      )}

      {totalPages > 1 && (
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
      )}

      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Application Status</AlertDialogTitle>
            <AlertDialogDescription className={dialogMessageColor}>
              {dialogMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIsDialogOpen(false)}>
              Close
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Authentication</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center mb-4">
            <Button variant="ghost" onClick={() => setActiveForm("signin")}>
              Sign In
            </Button>
            <Button variant="ghost" onClick={() => setActiveForm("register")}>
              Register
            </Button>
            {activeForm === "signin" ? (
              <LoginComponent />
            ) : (
              <RegisterComponent />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default JobOffer;
