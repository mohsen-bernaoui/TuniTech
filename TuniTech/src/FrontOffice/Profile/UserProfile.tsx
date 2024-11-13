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
import { Separator } from "@/components/ui/separator";

import { LinkIcon } from "lucide-react";
import userService from "@/services/User/UserService";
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
  socialLinks: {
    linkedIn: "https://www.linkedin.com/in/johndoe",
    github: "https://github.com/johndoe",
    personalWebsite: "https://www.johndoe.com",
  },
};
function UserProfile() {
  const [candidate, setCandidate] = useState(candidateData);

  return (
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
  );
}
export default UserProfile;
