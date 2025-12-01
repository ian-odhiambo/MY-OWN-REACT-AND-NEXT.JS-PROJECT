import React from "react";
import Hero from "../COMPONENTS/Hero";
import HomeCards from '../COMPONENTS/HomeCards'
import JobListings from '../COMPONENTS/JobListings'
import ViewAllJobs from '../COMPONENTS/ViewAllJobs'

const HomePage = () => {
  return (
    <>
      <Hero />
      <HomeCards />
      <JobListings isHome = {true}/>
      <ViewAllJobs />
    </>
  );
};

export default HomePage;