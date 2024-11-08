"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useParams } from "react-router-dom";

// Mock API calls - replace with actual API calls
const fetchCandidate = async (id) => {
  // Simulated API response for editing
  return {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    status: "new",
    education: [
      {
        institution: "University of Example",
        degree: "Bachelor of Science",
        fieldOfStudy: "Computer Science",
        startDate: "2016-09-01",
        endDate: "2020-06-30",
        graduated: true,
      },
    ],
    workExperience: [
      {
        company: "Tech Corp",
        position: "Software Developer",
        startDate: "2020-07-01",
        endDate: null,
        responsibilities: "Developing web applications using React and Node.js",
      },
    ],
    socialLinks: {
      linkedIn: "https://linkedin.com/in/johndoe",
      github: "https://github.com/johndoe",
      personalWebsite: "https://johndoe.com",
    },
  };
};

const saveCandidate = async (data) => {
  // Simulated API call to save candidate data
  console.log("Saving candidate data:", data);
  // In a real application, you would make an API call here
  return { success: true };
};

export default function CandidateForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const loadCandidate = async () => {
        const data = await fetchCandidate(id);
        reset(data);
      };
      loadCandidate();
    }
  }, [id, reset]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await saveCandidate(data);
      // Handle success (e.g., show a success message, redirect)
    } catch (error) {
      // Handle error (e.g., show an error message)
    }
    setIsLoading(false);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          {id ? "Edit" : "Create"} Candidate Profile
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>
            <Input id="name" {...register("name", { required: true })} />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <Input
              id="email"
              type="email"
              {...register("email", { required: true })}
            />
          </div>
          <div>
            <label
              htmlFor="status"
              className="block text-sm font-medium text-gray-700"
            >
              Status
            </label>
            <Select id="status" {...register("status")}>
              <option value="new">New</option>
              <option value="in review">In Review</option>
              <option value="interview">Interview</option>
              <option value="hired">Hired</option>
              <option value="rejected">Rejected</option>
            </Select>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Education</h3>
            {/* Add fields for education */}
            <div>
              <label
                htmlFor="institution"
                className="block text-sm font-medium text-gray-700"
              >
                Institution
              </label>
              <Input
                id="institution"
                {...register("education[0].institution")}
              />
            </div>
            <div>
              <label
                htmlFor="degree"
                className="block text-sm font-medium text-gray-700"
              >
                Degree
              </label>
              <Input id="degree" {...register("education[0].degree")} />
            </div>
            {/* Add more education fields as needed */}
          </div>
          <div>
            <h3 className="text-lg font-semibold">Work Experience</h3>
            {/* Add fields for work experience */}
            <div>
              <label
                htmlFor="company"
                className="block text-sm font-medium text-gray-700"
              >
                Company
              </label>
              <Input id="company" {...register("workExperience[0].company")} />
            </div>
            <div>
              <label
                htmlFor="position"
                className="block text-sm font-medium text-gray-700"
              >
                Position
              </label>
              <Input
                id="position"
                {...register("workExperience[0].position")}
              />
            </div>
            <div>
              <label
                htmlFor="responsibilities"
                className="block text-sm font-medium text-gray-700"
              >
                Responsibilities
              </label>
              <Textarea
                id="responsibilities"
                {...register("workExperience[0].responsibilities")}
              />
            </div>
            {/* Add more work experience fields as needed */}
          </div>
          <div>
            <h3 className="text-lg font-semibold">Social Links</h3>
            <div>
              <label
                htmlFor="linkedIn"
                className="block text-sm font-medium text-gray-700"
              >
                LinkedIn
              </label>
              <Input id="linkedIn" {...register("socialLinks.linkedIn")} />
            </div>
            <div>
              <label
                htmlFor="github"
                className="block text-sm font-medium text-gray-700"
              >
                GitHub
              </label>
              <Input id="github" {...register("socialLinks.github")} />
            </div>
            <div>
              <label
                htmlFor="personalWebsite"
                className="block text-sm font-medium text-gray-700"
              >
                Personal Website
              </label>
              <Input
                id="personalWebsite"
                {...register("socialLinks.personalWebsite")}
              />
            </div>
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : "Save"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
