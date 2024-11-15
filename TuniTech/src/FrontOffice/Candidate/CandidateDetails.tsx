"use client";

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  CalendarIcon,
  BuildingIcon,
  GraduationCapIcon,
  BriefcaseIcon,
  LinkedinIcon,
  GithubIcon,
  GlobeIcon,
} from "lucide-react";
import candidateServices from "@/services/Candidates/candidateServices";

export default function CandidateProfile() {
  const [candidate, setCandidate] = useState<any>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const loadCandidates = async () => {
      try {
        const data = await candidateServices.getCandidate(id);
        setCandidate(data[0]);
        console.log(data[0]);
      } catch (error) {
        console.error("Failed to fetch candidate", error);
      }
    };
    loadCandidates();
  }, []);

  if (!candidate)
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );

  return (
    <div>
      <Card className="w-full max-w-4xl mx-auto my-4">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center space-x-4">
            <Avatar className="w-16 h-16">
              <AvatarImage
                src={`https://api.dicebear.com/6.x/initials/svg?seed=${candidate?.userId.firstName}`}
                alt={candidate?.userId.firstName}
              />
              <AvatarFallback>
                {candidate?.userId.firstName
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl font-bold">
                {candidate?.userId.firstName}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {candidate?.userId.email}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary">{candidate?.status}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center">
                  <GraduationCapIcon className="mr-2 h-5 w-5" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                {candidate?.education.map((edu: any, index: number) => (
                  <div key={index} className="mb-4">
                    <h4 className="font-medium">
                      {edu.degree} in {edu.fieldOfStudy}
                    </h4>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <BuildingIcon className="mr-1 h-4 w-4" />
                      {edu.institution}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <CalendarIcon className="mr-1 h-4 w-4" />
                      {new Date(edu.startDate).getFullYear()} -{" "}
                      {edu.endDate
                        ? new Date(edu.endDate).getFullYear()
                        : "Present"}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center">
                  <BriefcaseIcon className="mr-2 h-5 w-5" />
                  Work Experience
                </CardTitle>
              </CardHeader>
              <CardContent>
                {candidate?.workExperience.map((exp: any, index: number) => (
                  <div key={index} className="mb-4">
                    <h4 className="font-medium">{exp.position}</h4>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <BuildingIcon className="mr-1 h-4 w-4" />
                      {exp.company}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <CalendarIcon className="mr-1 h-4 w-4" />
                      {new Date(exp.startDate).getFullYear()} -{" "}
                      {exp.endDate
                        ? new Date(exp.endDate).getFullYear()
                        : "Present"}
                    </p>
                    <p className="text-sm mt-1">{exp.responsibilities}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          <Separator className="my-6" />
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                Social Links
              </CardTitle>
            </CardHeader>
            <CardContent>
              {candidate?.socialLinks && (
                <div className="flex flex-wrap gap-4">
                  <a
                    href={candidate?.socialLinks?.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-blue-600 hover:underline"
                  >
                    <LinkedinIcon className="mr-1 h-4 w-4" />
                    LinkedIn Profile
                  </a>
                  <a
                    href={candidate?.socialLinks?.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-gray-600 hover:underline"
                  >
                    <GithubIcon className="mr-1 h-4 w-4" />
                    GitHub Profile
                  </a>
                  <a
                    href={candidate?.socialLinks?.personalWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-green-600 hover:underline"
                  >
                    <GlobeIcon className="mr-1 h-4 w-4" />
                    Personal Website
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
