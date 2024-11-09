"use client";

import { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { PlusCircleIcon, MinusCircleIcon } from "lucide-react";

// Mock API calls - replace with actual API calls
const fetchCandidate = async (id: string) => {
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

const saveCandidate = async (data: any) => {
  // Simulated API call to save candidate data
  console.log("Saving candidate data:", data);
  // In a real application, you would make an API call here
  return { success: true };
};

export default function CandidateForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, reset, control } = useForm();
  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: "education",
  });
  const {
    fields: workFields,
    append: appendWork,
    remove: removeWork,
  } = useFieldArray({
    control,
    name: "workExperience",
  });

  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      const loadCandidate = async () => {
        const data = await fetchCandidate(id);
        reset(data);
      };
      loadCandidate();
    }
  }, [id, reset]);

  const onSubmit = async (data: any) => {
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
    <div >
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {id ? "Edit" : "Create"} Candidate Profile
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Name
                </label>
                <Input
                  id="name"
                  {...register("name", { required: true })}
                  className="mt-1"
                />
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
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="status"
                className="block text-sm font-medium text-gray-700"
              >
                Status
              </label>
              <Select
                onValueChange={(value) =>
                  register("status").onChange({ target: { value } })
                }
              >
                <SelectTrigger className="w-full mt-1">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="in review">In Review</SelectItem>
                  <SelectItem value="interview">Interview</SelectItem>
                  <SelectItem value="hired">Hired</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Separator />
            <div>
              <h3 className="text-lg font-semibold mb-2">Education</h3>
              {educationFields.map((field, index) => (
                <div
                  key={field.id}
                  className="space-y-4 p-4 bg-gray-50 rounded-md mb-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`education.${index}.institution`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        Institution
                      </label>
                      <Input
                        id={`education.${index}.institution`}
                        {...register(`education.${index}.institution`)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`education.${index}.degree`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        Degree
                      </label>
                      <Input
                        id={`education.${index}.degree`}
                        {...register(`education.${index}.degree`)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`education.${index}.startDate`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        Start Date
                      </label>
                      <Input
                        id={`education.${index}.startDate`}
                        type="date"
                        {...register(`education.${index}.startDate`)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`education.${index}.endDate`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        End Date
                      </label>
                      <Input
                        id={`education.${index}.endDate`}
                        type="date"
                        {...register(`education.${index}.endDate`)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => removeEducation(index)}
                    className="mt-2"
                  >
                    <MinusCircleIcon className="w-4 h-4 mr-2" />
                    Remove Education
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  appendEducation({
                    institution: "",
                    degree: "",
                    startDate: "",
                    endDate: "",
                  })
                }
              >
                <PlusCircleIcon className="w-4 h-4 mr-2" />
                Add Education
              </Button>
            </div>
            <Separator />
            <div>
              <h3 className="text-lg font-semibold mb-2">Work Experience</h3>
              {workFields.map((field, index) => (
                <div
                  key={field.id}
                  className="space-y-4 p-4 bg-gray-50 rounded-md mb-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`workExperience.${index}.company`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        Company
                      </label>
                      <Input
                        id={`workExperience.${index}.company`}
                        {...register(`workExperience.${index}.company`)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`workExperience.${index}.position`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        Position
                      </label>
                      <Input
                        id={`workExperience.${index}.position`}
                        {...register(`workExperience.${index}.position`)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`workExperience.${index}.startDate`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        Start Date
                      </label>
                      <Input
                        id={`workExperience.${index}.startDate`}
                        type="date"
                        {...register(`workExperience.${index}.startDate`)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`workExperience.${index}.endDate`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        End Date
                      </label>
                      <Input
                        id={`workExperience.${index}.endDate`}
                        type="date"
                        {...register(`workExperience.${index}.endDate`)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor={`workExperience.${index}.responsibilities`}
                      className="block text-sm font-medium text-gray-700"
                    >
                      Responsibilities
                    </label>
                    <Textarea
                      id={`workExperience.${index}.responsibilities`}
                      {...register(`workExperience.${index}.responsibilities`)}
                      className="mt-1"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => removeWork(index)}
                    className="mt-2"
                  >
                    <MinusCircleIcon className="w-4 h-4 mr-2" />
                    Remove Work Experience
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  appendWork({
                    company: "",
                    position: "",
                    startDate: "",
                    endDate: "",
                    responsibilities: "",
                  })
                }
              >
                <PlusCircleIcon className="w-4 h-4 mr-2" />
                Add Work Experience
              </Button>
            </div>
            <Separator />
            <div>
              <h3 className="text-lg font-semibold mb-2">Social Links</h3>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="linkedIn"
                    className="block text-sm font-medium text-gray-700"
                  >
                    LinkedIn
                  </label>
                  <Input
                    id="linkedIn"
                    {...register("socialLinks.linkedIn")}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label
                    htmlFor="github"
                    className="block text-sm font-medium text-gray-700"
                  >
                    GitHub
                  </label>
                  <Input
                    id="github"
                    {...register("socialLinks.github")}
                    className="mt-1"
                  />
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
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? "Saving..." : "Save"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
