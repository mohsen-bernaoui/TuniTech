"use client";

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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

import { StageBadge } from "@/FrontOffice/Hiring/parts";
export default function CandidateProfile() {
  const [candidate, setCandidate] = useState<any>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const loadCandidates = async () => {
      try {
        const data = await candidateServices.getCandidate(id);
        setCandidate(data);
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
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback>
                {[candidate.userId.firstName, candidate.userId.lastName].map((part: string) => part?.[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">
                {candidate?.userId.firstName} {candidate?.userId.lastName}
              </h1>
              <p className="text-sm text-muted-foreground">
                {candidate?.userId.email}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <ul className="grid justify-items-end gap-1">
              {candidate.applications.map((a) => (
                <li key={a.jobId} className="flex items-center gap-2 text-sm">
                  <span>{a.title}</span>
                  <StageBadge stage={a.status} />
                </li>
              ))}
            </ul>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold flex items-center">
                  <GraduationCapIcon className="mr-2 h-5 w-5" />
                  Education
                </h2>
              </CardHeader>
              <CardContent>
                {candidate?.education.map((edu: any, index: number) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-medium">
                      {edu.degree} in {edu.fieldOfStudy}
                    </h3>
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
                <h2 className="text-lg font-semibold flex items-center">
                  <BriefcaseIcon className="mr-2 h-5 w-5" />
                  Work Experience
                </h2>
              </CardHeader>
              <CardContent>
                {candidate?.workExperience.map((exp: any, index: number) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-medium">{exp.position}</h3>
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
          {candidate.skills?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Skills">
              {candidate.skills.map((skill: string) => <Badge key={skill} variant="secondary">{skill}</Badge>)}
            </div>
          )}
          {Object.values(candidate.socialLinks ?? {}).some(Boolean) && (
            <>
              <Separator className="my-6" />
              <div className="flex flex-wrap gap-4">
                {candidate.socialLinks.linkedIn && (
                  <a href={candidate.socialLinks.linkedIn} target="_blank" rel="noopener noreferrer"
                    className="flex items-center text-sm text-blue-600 hover:underline">
                    <LinkedinIcon className="mr-1 h-4 w-4" />
                    LinkedIn
                  </a>
                )}
                {candidate.socialLinks.github && (
                  <a href={candidate.socialLinks.github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center text-sm text-blue-600 hover:underline">
                    <GithubIcon className="mr-1 h-4 w-4" />
                    GitHub
                  </a>
                )}
                {candidate.socialLinks.personalWebsite && (
                  <a href={candidate.socialLinks.personalWebsite} target="_blank" rel="noopener noreferrer"
                    className="flex items-center text-sm text-blue-600 hover:underline">
                    <GlobeIcon className="mr-1 h-4 w-4" />
                    Website
                  </a>
                )}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
