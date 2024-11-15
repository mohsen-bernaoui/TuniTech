import UserProfile from "./UserProfile";
import CandidateInformation from "../Candidate/CandidateInformation";
import { getUserid } from "@/utils/getUserRole";
function Profile() {
  const Id = getUserid();
  return (
    <div className="container mx-auto p-4">
      <UserProfile userId={Id} />
      <CandidateInformation />
    </div>
  );
}

export default Profile;
