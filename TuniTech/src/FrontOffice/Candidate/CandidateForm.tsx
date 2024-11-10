"use client";

import { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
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
import candidateServices from "@/services/Candidates/candidateServices";

export default function CandidateForm() {
  const navigate = useNavigate();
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
        const data = await candidateServices.getCandidate(id);
        reset(data);
      };
      loadCandidate();
    }
  }, [id, reset]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await candidateServices.createCandidate(data);
      navigate("/candidates");
    } catch (error) {
      console.error("Submission error:", error); // Log full error details
    }
    setIsLoading(false);
  };

  return (
    <div>
      <Card className="w-full max-w-4xl mx-auto ">
        <CardHeader>
          <CardTitle className="text-2xl font-bold ">
            {id ? "Edit" : "Create"} Candidate Profile 👔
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
                  Name 🙋🏻‍♂️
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
                  Email 📩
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
                Status 💼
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
              <h3 className="text-lg font-semibold mb-2">Education 🎓</h3>
              {educationFields.map((field, index) => (
                <div
                  key={field.id}
                  className="space-y-4 p-4 bg-gray-50 rounded-md mb-4 border-dashed border-2"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`education.${index}.institution`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        Institution 🏛️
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
                        Degree 📚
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
              <h3 className="text-lg font-semibold mb-2">Work Experience 💻</h3>
              {workFields.map((field, index) => (
                <div
                  key={field.id}
                  className="space-y-4 p-4 bg-gray-50 rounded-md mb-4 border-dashed border-2"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`workExperience.${index}.company`}
                        className="block text-sm font-medium text-gray-700"
                      >
                        Company 🏙️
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
                        Position ♟️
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
                      Responsibilities 🤝🏼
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
              <h3 className="text-lg font-semibold mb-2">Social Links 🔗</h3>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="linkedIn"
                    className="block text-sm font-medium text-gray-700"
                  >
                    LinkedIn
                  </label>
                  <div className="flex mt-1">
                    <div className="flex items-center justify-center w-10  bg-gray-100 border border-r-0 rounded-l-md">
                      <svg className="w-5 h-5 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                      </svg>
                    </div>
                    <Input
                      id="linkedIn"
                      {...register("socialLinks.linkedIn")}
                      className="rounded-l-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="github" className="block text-sm font-medium text-gray-700">
                    GitHub
                  </label>
                  <div className="flex mt-1">
                    <div className="flex items-center justify-center w-10 bg-gray-100 border border-r-0 rounded-l-md">
                      <svg className="w-5 h-5 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                      </svg>
                    </div>
                    <Input
                      id="github"
                      {...register("socialLinks.github")}
                      className="rounded-l-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="personalWebsite" className="block text-sm font-medium text-gray-700">
                    Personal Website
                  </label>
                  <div className="flex mt-1">
                    <div className="flex items-center justify-center w-10 bg-gray-100 border border-r-0 rounded-l-md">
                      <svg className="w-5 h-5 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                      </svg>
                    </div>
                    <Input
                      id="personalWebsite"
                      {...register("socialLinks.personalWebsite")}
                      className="rounded-l-none"
                    />
                  </div>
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
