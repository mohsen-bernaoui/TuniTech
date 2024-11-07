import React, { useState } from "react";

// Mock data - replace with actual API calls in a real application
const jobOffers = [
  {
    id: "job1",
    title: "Senior Software Engineer",
    company: "Tech Innovators Inc.",
    location: "San Francisco, CA",
    salary: "$120,000 - $160,000",
    type: "Full-time",
    postedDate: "2023-06-01",
    description:
      "We are seeking a talented Senior Software Engineer to join our dynamic team...",
  },
  {
    id: "job2",
    title: "UX/UI Designer",
    company: "Creative Designs Co.",
    location: "New York, NY",
    salary: "$90,000 - $120,000",
    type: "Full-time",
    postedDate: "2023-06-05",
    description:
      "Join our creative team as a UX/UI Designer and help shape the future of digital experiences...",
  },
  {
    id: "job3",
    title: "Data Scientist",
    company: "Data Insights Corp.",
    location: "Remote",
    salary: "$100,000 - $140,000",
    type: "Full-time",
    postedDate: "2023-06-10",
    description:
      "We're looking for a skilled Data Scientist to help us uncover insights from complex datasets...",
  },
];

function JobOffer() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJobs = jobOffers.filter((job) =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Job Offers</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search jobs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="space-y-4">
        {filteredJobs.map((job) => (
          <div key={job.id} className="border border-gray-200 rounded p-4">
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p className="text-gray-600">{job.company}</p>
            <div className="mt-2">
              <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2">
                {job.location}
              </span>
              <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2">
                {job.salary}
              </span>
              <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700">
                {job.type}
              </span>
            </div>
            <p className="mt-2 text-gray-700">
              Posted on: {new Date(job.postedDate).toLocaleDateString()}
            </p>
            <p className="mt-2">{job.description}</p>
            <div className="mt-4">
              <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2">
                Apply Now
              </button>
              <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded">
                Save Job
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default JobOffer;
