import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CalendarIcon,
  MapPinIcon,
  BriefcaseIcon,
  UsersIcon,
  BanknoteIcon,
} from "lucide-react";

// Assuming this service exists and works as expected
import jobService from "@/services/Job/JobServices";
import { SaveButton, useSavedJobs } from "../SaveButton";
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

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false); // For managing the dialog
  const [dialogMessage, setDialogMessage] = useState(""); // For dynamic dialog message
  const { saved, toggle } = useSavedJobs();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const jobData = await jobService.getJob(id);
        if (jobData) {
          setJob(jobData);
        } else {
          setError("Job not found");
        }
      } catch (err) {
        setError("Failed to load job details. Please try again later.");
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async () => {
    try {
      const response = await jobService.applyForJob(id);
      if (response.message === "You have already applied for this job") {
        setDialogMessage(response.message); // Show message if already applied
      } else {
        setDialogMessage("You have successfully applied for this job!"); // Success message
      }
      setIsDialogOpen(true);
    } catch (err) {
      setDialogMessage("Failed to apply for this job. Please try again later.");
      setIsDialogOpen(true);
    }
  };

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <Card className="border-none shadow-lg">
          <CardContent className="pt-6">
            <p className="text-red-500 text-center">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!job) {
    return <JobDetailsSkeleton />;
  }

  return (
    <div className="container mx-auto p-4 mt-5">
      <Card className="border-none shadow-lg overflow-hidden">
        <CardHeader className="bg-[hsl(226_45%_16%)] text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="mb-2 text-3xl font-bold">
                {job.title}
              </h1>
              <CardDescription className="text-white max-w-2xl font-semibold">
                {job.description}
              </CardDescription>
            </div>
            {job.priority && (
            <Badge
              variant={
                job.priority === "high"
                  ? "destructive"
                  : job.priority === "medium"
                  ? "default"
                  : "secondary"
              }
              className="text-sm px-3 py-1"
            >
              {job.priority} priority
            </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <InfoItem
                icon={<MapPinIcon className="w-5 h-5" />}
                label="Location"
                value={job.location}
              />
              <InfoItem
                icon={<BanknoteIcon className="w-5 h-5" />}
                label="Salary"
                value={`$${job.salary.toLocaleString()}`}
              />
              <InfoItem
                icon={<BriefcaseIcon className="w-5 h-5" />}
                label="Job Type"
                value={job.type}
              />
              <InfoItem
                icon={<UsersIcon className="w-5 h-5" />}
                label="Applicants"
                value={`${job.candidatesApplied.length} ${job.candidatesApplied.length === 1 ? "candidate" : "candidates"}`}
              />
            </div>
            <div className="space-y-4">
              <InfoItem
                icon={<CalendarIcon className="w-5 h-5" />}
                label="Posted on"
                value={new Date(job.postedOn).toLocaleDateString()}
              />
              <InfoItem
                icon={<CalendarIcon className="w-5 h-5" />}
                label="Expires on"
                value={job.expirationDate ? new Date(job.expirationDate).toLocaleDateString() : "Not set"}
              />
            </div>
          </div>
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-2">Requirements</h2>
            <p className="text-gray-700">{job.requirements}</p>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button className="w-full sm:w-auto" onClick={handleApply}>
              Apply Now
            </Button>
            <SaveButton className="w-full sm:w-auto" saved={saved.includes(id!)} onClick={() => toggle(id!)} />
          </div>
        </CardContent>
      </Card>

      {/* Alert Dialog for Application Status */}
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

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-center space-x-2 text-sm">
      {icon}
      <span className="text-gray-500">{label}:</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function JobDetailsSkeleton() {
  return (
    <div className="container mx-auto p-4 mt-5">
      <Card className="border-none shadow-lg overflow-hidden">
        <CardHeader className="bg-muted">
          <Skeleton className="h-8 w-3/4 bg-gray-300" />
          <Skeleton className="h-4 w-1/2 mt-2 bg-gray-300" />
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-6 w-full" />
            ))}
          </div>
          <Skeleton className="h-20 w-full mt-6" />
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Skeleton className="h-10 w-full sm:w-32" />
            <Skeleton className="h-10 w-full sm:w-32" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
