import React from "react";
import UserProfile from "./UserProfile";
import CandidateInformation from "../Candidate/CandidateInformation";

function Profile() {
  return (
    <div className="container mx-auto p-4">
      <UserProfile />
      <CandidateInformation />
    </div>
  );
}

export default Profile;
