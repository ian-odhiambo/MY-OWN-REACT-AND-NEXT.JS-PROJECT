import React from "react";
import { useState, useEffect } from "react";
// import jobs from '../jobs.json'
import JobListing from "./JobListing";
import Spinner from "./Spinner";

const JobListings = ({ isHome = false }) => {
  // const jobListings = isHome ? jobs.slice(0, 3): jobs;
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const apiUrl = isHome ? "http://localhost:8000/jobs?_limit=3" : "http://localhost:8000/jobs"
      try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        setJobs(data);
      } catch (error) {
        console.log("error fetching data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs(
  }, []);

  return (
    <section className="bg-blue-200 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h1 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          {isHome ? "Recent Jobs" : "Browse Jobs"} Browse Jobs
        </h1>
      </div>

      {loading ? (
        <Spinner loading={loading} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {jobs.map((job) => (
            <JobListing key={job.id} job={job} />
          ))}
        </div>
      )}

      {/* Job Listing 1 */}

      {/* <div className="bg-white rounded-xl shadow-md relative">
          <div className="p-4">
            <div className="mb-6">
              <div className="text-gray-800 my-2">Remote</div>
              <div className="text-xl font-bold">React.js Developer</div>
              <div className="mb-5">
                Are you passionate about front-end developement? Join our team
                in Elgeyo Marakwet county and work on exciting projects that
                make a difference...
              </div>
              <div className="text-indigo-700 mb-2">KES140k - KES160k/Year</div>
              <div className="border border-gray-200 mb-5"></div>
              <div className="flex flex-col lg:flex-row justify-between mb-4">
                <div className="text-orange-800 mb-3">
                  <i className="fa-solid fa-location-dot text-lg"></i>
                  RiftValley Branch
                </div>
                <a
                  href="job.html"
                  className="h-[36px] bg-indigo-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-center text-sm"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md relative">
          <div className="p-4">
            <div className="mb-6">
              <div className="text-gray-800 my-2">Remote</div>
              <div className="text-xl font-bold">React.js Developer</div>
              <div className="mb-5">
                Are you passionate about front-end developement? Join our team
                in Elgeyo Marakwet county and work on exciting projects that
                make a difference...
              </div>
              <div className="text-indigo-700 mb-2">KES140k - KES160k/Year</div>
              <div className="border border-gray-200 mb-5"></div>
              <div className="flex flex-col lg:flex-row justify-between mb-4">
                <div className="text-orange-800 mb-3">
                  <i className="fa-solid fa-location-dot text-lg"></i>
                  RiftValley Branch
                </div>
                <a
                  href="job.html"
                  className="h-[36px] bg-indigo-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-center text-sm"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div> */}
    </section>
  );
};

export default JobListings;
