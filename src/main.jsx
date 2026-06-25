import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";

import Root from "./components/Root/Root";
import Home from "./components/Home/Home";
import AppliedJobs from "./components/appliedjobs/Appliedjobs";
import ErrorPage from "./components/errorPage/ErrorPage";
import JobDetails from "./components/jobdetails/JobDetails";
import Jobs from "./components/job/jobs";
import Statistics from "./components/statistics/Statistic";
import Blog from "./components/blog/Blog";
import BlogDetails from "./components/blog/BlogDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "applied",
        element: <AppliedJobs />,
        loader: () => fetch("/jobs.json"),
      },
      {
        path: "job/:id",
        element: <JobDetails />,
        loader: () => fetch("/jobs.json"),
      },
      {
        path: "jobs",
        element: <Jobs />,
        loader: () => fetch("/jobs.json"),
      },
      {
        path: "statistics",
        element: <Statistics />,
      },
      {
        path: "blogs",
        element: <Blog />,
      },
      {
        path: "blogdetails/:id",
        element: <BlogDetails />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);