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
import userService from "@/services/User/UserService";
import { LinkIcon } from "lucide-react";

function UserProfile({ userId }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUser(userId);
        setUserData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching user data:', error);
        setLoading(false);
      }
    };

    if (userId) {
      fetchUserData();
    }
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (!userData) return <div>No user data found</div>;

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center space-x-4">
          <Avatar className="h-20 w-20">
            <AvatarImage
              src="/placeholder-avatar.jpg"
              alt={`${userData.firstName} ${userData.lastName}`}
            />
            <AvatarFallback>
              {userData.firstName[0]}
              {userData.lastName[0]}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle>
              {userData.firstName} {userData.lastName}
            </CardTitle>
            <CardDescription>{userData.email}</CardDescription>
            <Badge variant="outline" className="mt-2">
              {userData.role}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p>
              <strong>Phone:</strong> {userData.phone || 'Not provided'}
            </p>
            <p>
              <strong>Address:</strong> {userData.address || 'Not provided'}
            </p>
          </div>
          <div>
            <p>
              <strong>Date of Birth:</strong>{" "}
              {new Date(userData.dob).toLocaleDateString()}
            </p>
            <p>
              <strong>Gender:</strong> {userData.gender}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                userData.archived ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
              }`}>
                {userData.archived ? 'Inactive' : 'Active'}
              </span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default UserProfile;
