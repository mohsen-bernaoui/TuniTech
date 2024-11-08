import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "react-router-dom";

const fetchCandidate = async (id) => {
  // Simulated API response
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

export default function CandidateProfile() {
  const [candidate, setCandidate] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    const loadCandidate = async () => {
      const data = await fetchCandidate(id);
      setCandidate(data);
    };
    loadCandidate();
  }, [id]);

  if (!candidate) return <div>Loading...</div>;

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Candidate Profile</CardTitle>
        <Link to={`/candidates/${id}/edit`}>
          <Button>Edit Profile</Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold">Personal Information</h3>
            <p>Name: {candidate.name}</p>
            <p>Email: {candidate.email}</p>
            <p>Status: {candidate.status}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Education</h3>
            {candidate.education.map((edu, index) => (
              <div key={index} className="mb-2">
                <p>
                  {edu.degree} in {edu.fieldOfStudy}
                </p>
                <p>{edu.institution}</p>
                <p>
                  {new Date(edu.startDate).getFullYear()} -{" "}
                  {edu.endDate
                    ? new Date(edu.endDate).getFullYear()
                    : "Present"}
                </p>
              </div>
            ))}
          </div>
          <div>
            <h3 className="text-lg font-semibold">Work Experience</h3>
            {candidate.workExperience.map((exp, index) => (
              <div key={index} className="mb-2">
                <p>
                  {exp.position} at {exp.company}
                </p>
                <p>
                  {new Date(exp.startDate).getFullYear()} -{" "}
                  {exp.endDate
                    ? new Date(exp.endDate).getFullYear()
                    : "Present"}
                </p>
                <p>{exp.responsibilities}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 className="text-lg font-semibold">Social Links</h3>
            <p>
              LinkedIn:{" "}
              <a
                href={candidate.socialLinks.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
              >
                {candidate.socialLinks.linkedIn}
              </a>
            </p>
            <p>
              GitHub:{" "}
              <a
                href={candidate.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {candidate.socialLinks.github}
              </a>
            </p>
            <p>
              Personal Website:{" "}
              <a
                href={candidate.socialLinks.personalWebsite}
                target="_blank"
                rel="noopener noreferrer"
              >
                {candidate.socialLinks.personalWebsite}
              </a>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
