import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CalendarIcon,
  BriefcaseIcon,
  FileTextIcon,
  LinkIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";

// Mock data
const candidateData = {
  userId: {
    _id: "12345",
    email: "john.doe@example.com",
    firstName: "John",
    lastName: "Doe",
    dob: "1990-01-01",
    gender: "Male",
    phone: "+1234567890",
    address: "123 Main St, Anytown, USA",
  },
  status: "in review",
  documents: [
    {
      _id: "doc1",
      type: "resume",
      status: "verified",
      uploadedAt: "2023-01-15",
      fileUrl: "/path/to/resume.pdf",
    },
    {
      _id: "doc2",
      type: "cover letter",
      status: "submitted",
      uploadedAt: "2023-01-16",
      fileUrl: "/path/to/cover-letter.pdf",
    },
    {
      _id: "doc3",
      type: "certificate",
      status: "rejected",
      uploadedAt: "2023-01-17",
      fileUrl: "/path/to/certificate.pdf",
    },
  ],
  jobsApplied: [
    {
      _id: "job1",
      title: "Senior Developer",
      status: "open",
      appliedDate: "2023-05-01",
      description: "Exciting opportunity for a senior developer...",
    },
    {
      _id: "job2",
      title: "Full Stack Engineer",
      status: "closed",
      appliedDate: "2023-04-15",
      description: "Looking for a full stack engineer to join our team...",
    },
  ],
  education: [
    {
      institution: "University of Example",
      degree: "Bachelor of Science",
      fieldOfStudy: "Computer Science",
      startDate: "2016-09-01",
      endDate: "2020-05-31",
      graduated: true,
    },
    {
      institution: "Tech Institute",
      degree: "Master of Science",
      fieldOfStudy: "Artificial Intelligence",
      startDate: "2020-09-01",
      endDate: "2022-06-30",
      graduated: true,
    },
  ],
  workExperience: [
    {
      company: "Tech Corp",
      position: "Software Developer",
      startDate: "2020-06-01",
      endDate: "2023-05-31",
      responsibilities:
        "Developed and maintained web applications using React and Node.js. Collaborated with cross-functional teams to deliver high-quality software products.",
    },
    {
      company: "Startup Inc",
      position: "Junior Developer",
      startDate: "2018-07-01",
      endDate: "2020-05-31",
      responsibilities:
        "Assisted in the development of mobile applications using React Native. Participated in code reviews and implemented bug fixes.",
    },
  ],
  socialLinks: {
    linkedIn: "https://www.linkedin.com/in/johndoe",
    github: "https://github.com/johndoe",
    personalWebsite: "https://www.johndoe.com",
  },
  history: [
    { status: "new", date: "2023-01-01" },
    { status: "in review", date: "2023-02-15" },
  ],
};

const skillsList = [
  { name: "JavaScript", type: "Frontend" },
  { name: "React", type: "Frontend" },
  { name: "Vue.js", type: "Frontend" },
  { name: "Angular", type: "Frontend" },
  { name: "HTML", type: "Frontend" },
  { name: "CSS", type: "Frontend" },
  { name: "Node.js", type: "Backend" },
  { name: "Python", type: "Backend" },
  { name: "Java", type: "Backend" },
  { name: "C#", type: "Backend" },
  { name: "PHP", type: "Backend" },
  { name: "Ruby", type: "Backend" },
  { name: "SQL", type: "Database" },
  { name: "MongoDB", type: "Database" },
  { name: "PostgreSQL", type: "Database" },
  { name: "MySQL", type: "Database" },
  { name: "AWS", type: "DevOps" },
  { name: "Docker", type: "DevOps" },
  { name: "Kubernetes", type: "DevOps" },
  { name: "Git", type: "Version Control" },
];

const skillTypes = ["All", "Frontend", "Backend", "Database", "DevOps", "Version Control"];


function Profile() {
  const [candidate, setCandidate] = useState(candidateData);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  // In a real application, you would fetch the candidate data here
  useEffect(() => {
    // Fetch candidate data
  }, []);

  const handleSkillToggle = (skill) => {
    setSelectedSkills((prevSkills) =>
      prevSkills.includes(skill)
        ? prevSkills.filter((s) => s !== skill)
        : [...prevSkills, skill]
    );
  };

  const handleRemoveSkill = (skill) => {
    setSelectedSkills((prevSkills) => prevSkills.filter((s) => s !== skill));
  };

  const handleClearAllSkills = () => {
    setSelectedSkills([]);
  };

  const filteredSkills = skillsList.filter((skill) => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "All" || skill.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="container mx-auto p-4">
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              <AvatarImage
                src="/placeholder-avatar.jpg"
                alt={`${candidate.userId.firstName} ${candidate.userId.lastName}`}
              />
              <AvatarFallback>
                {candidate.userId.firstName[0]}
                {candidate.userId.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>
                {candidate.userId.firstName} {candidate.userId.lastName}
              </CardTitle>
              <CardDescription>{candidate.userId.email}</CardDescription>
              <Badge variant="outline" className="mt-2">
                {candidate.status}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p>
                <strong>Phone:</strong> {candidate.userId.phone}
              </p>
              <p>
                <strong>Address:</strong> {candidate.userId.address}
              </p>
            </div>
            <div>
              <p>
                <strong>Date of Birth:</strong>{" "}
                {new Date(candidate.userId.dob).toLocaleDateString()}
              </p>
              <p>
                <strong>Gender:</strong> {candidate.userId.gender}
              </p>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="flex space-x-4">
            {Object.entries(candidate.socialLinks).map(([key, value]) => (
              <a
                key={key}
                href={value}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-blue-500 hover:text-blue-700"
              >
                <LinkIcon className="w-4 h-4 mr-1" />
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </a>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button>Edit Profile</Button>
        </CardFooter>
      </Card>

      <Tabs defaultValue="education" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="jobs">Applied Jobs</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
        </TabsList>
        <TabsContent value="education">
          <Card>
            <CardHeader>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                {candidate.education.map((edu, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-semibold">{edu.institution}</h3>
                    <p>
                      {edu.degree} in {edu.fieldOfStudy}
                    </p>
                    <p className="text-sm text-gray-500">
                      <CalendarIcon className="inline-block w-4 h-4 mr-1" />
                      {new Date(edu.startDate).getFullYear()} -{" "}
                      {new Date(edu.endDate).getFullYear()}
                    </p>
                    <Badge>{edu.graduated ? "Graduated" : "In Progress"}</Badge>
                  </div>
                ))}
              </ScrollArea>
            </CardContent>
            <CardFooter>
              <Button>Add Education</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="experience">
          <Card>
            <CardHeader>
              <CardTitle>Work Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                {candidate.workExperience.map((exp, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-semibold">{exp.position}</h3>
                    <p className="text-gray-600">{exp.company}</p>
                    <p className="text-sm text-gray-500">
                      <CalendarIcon className="inline-block w-4 h-4 mr-1" />
                      {new Date(exp.startDate).toLocaleDateString()} -{" "}
                      {new Date(exp.endDate).toLocaleDateString()}
                    </p>
                    <p className="mt-2">{exp.responsibilities}</p>
                  </div>
                ))}
              </ScrollArea>
            </CardContent>
            <CardFooter>
              <Button>Add Experience</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="documents">
          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                {candidate.documents.map((doc, index) => (
                  <div
                    key={index}
                    className="mb-4 flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-semibold capitalize">{doc.type}</h3>
                      <p className="text-sm text-gray-500">
                        <FileTextIcon className="inline-block w-4 h-4 mr-1" />
                        Uploaded on:{" "}
                        {new Date(doc.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant={
                          doc.status === "verified"
                            ? "success"
                            : doc.status === "rejected"
                            ? "destructive"
                            : "default"
                        }
                      >
                        {doc.status}
                      </Badge>
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </ScrollArea>
            </CardContent>
            <CardFooter>
              <Button>Upload New Document</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="jobs">
          <Card>
            <CardHeader>
              <CardTitle>Applied Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                {candidate.jobsApplied.map((job, index) => (
                  <div key={index} className="mb-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold">{job.title}</h3>
                      <Badge
                        variant={
                          job.status === "open" ? "default" : "secondary"
                        }
                      >
                        {job.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500">
                      <BriefcaseIcon className="inline-block w-4 h-4 mr-1" />
                      Applied on:{" "}
                      {new Date(job.appliedDate).toLocaleDateString()}
                    </p>
                    <p className="mt-2 text-sm">
                      {job.description.substring(0, 100)}...
                    </p>
                  </div>
                ))}
              </ScrollArea>
            </CardContent>
            <CardFooter>
              <Button>View All Jobs</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Application History</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                {candidate.history.map((entry, index) => (
                  <div key={index} className="mb-4 flex items-center space-x-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div>
                      <p className="font-semibold capitalize">{entry.status}</p>
                      <p className="text-sm text-gray-500">
                        <CalendarIcon className="inline-block w-4 h-4 mr-1" />
                        {new Date(entry.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="skills">
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
              <CardDescription>Select your skills from the list below</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col space-y-4">
                <div className="flex space-x-2">
                  <div className="relative flex-grow">
                    <SearchIcon className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-500" />
                    <Input
                      placeholder="Search skills..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select skill type" />
                    </SelectTrigger>
                    <SelectContent>
                      {skillTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <ScrollArea className="h-[300px] pr-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredSkills.map((skill) => (
                      <div key={skill.name} className="flex items-center space-x-2">
                        <Checkbox
                          id={skill.name}
                          checked={selectedSkills.includes(skill.name)}
                          onCheckedChange={() => handleSkillToggle(skill.name)}
                        />
                        <label
                          htmlFor={skill.name}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {skill.name}
                        </label>
                        <Badge variant="outline" className="ml-auto text-xs">
                          {skill.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col items-start">
              <div className="flex justify-between items-center w-full mb-2">
                <div className="text-sm font-semibold">Selected Skills:</div>
                {selectedSkills.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={handleClearAllSkills}>
                    Clear All
                  </Button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedSkills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs flex items-center">
                    {skill}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 ml-1"
                      onClick={() => handleRemoveSkill(skill)}
                    >
                      <XIcon className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default Profile;