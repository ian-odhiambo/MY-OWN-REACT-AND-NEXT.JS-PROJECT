import { useState } from "react";
import "./Index.css";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import MainLayOut from './LAYOUT/MainLayOut';
import HomePage from "./PAGES/HomePage";
import JobsPage from './PAGES/JobsPage'
import NotFoundPage from "./PAGES/NotFoundPage";
import JobPage from "./PAGES/JobPage";

const router = createBrowserRouter(
    createRoutesFromElements( <Route path="/" element={<MainLayOut />}>
      <Route index element={<HomePage />} />
      <Route path="/jobs" element={<JobsPage />} />
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/jobs/:id" element={<JobPage />} />
    </Route>)
)



function App  () {
  return <RouterProvider router={router}/>;
}

export default App;

//<><Navbar />

      // {/* Hero */}

      // <Hero title="Test Title" subtitle="This is the subtitle" />
      // {/* Developers and Employers */}

      // <HomeCards />

      // <JobListings />

      // <ViewAllJobs /></>
