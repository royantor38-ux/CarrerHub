import { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { getStoredJobApplication } from "../../utility/localstorage";


const AppliedJobs = () => {

    const jobs = useLoaderData();

    const [appliedjobs, setAppliedJobs] = useState([]);
    const [displayJobs, setDisplayJobs] = useState([]);

    const handleJobsFilter = filter => {

        if (filter === 'all') {
            setDisplayJobs(appliedjobs);
        }

        else if (filter === 'remote') {

            const remoteJobs = appliedjobs.filter(
                job => job.remote_or_onsite === 'Remote'
            );

            setDisplayJobs(remoteJobs);
        }

        else if (filter === 'onsite') {

            const onsiteJobs = appliedjobs.filter(
                job => job.remote_or_onsite === 'Onsite'
            );

            setDisplayJobs(onsiteJobs);
        }
    }

    useEffect(() => {

        const storedJobIds = getStoredJobApplication();

        if (jobs.length > 0) {

            const jobsApplied = [];

            for (const id of storedJobIds) {

                const job = jobs.find(job => job.id === parseInt(id));

                if (job) {
                    jobsApplied.push(job);
                }
            }

            setAppliedJobs(jobsApplied);
            setDisplayJobs(jobsApplied);
        }

    }, [jobs]);

    return (
        <div className="max-w-6xl mx-auto my-20">
            <div className="text-right mb-8">

                <details className="dropdown">
                    <summary className="btn">
                        Filter By
                    </summary>

                    <ul className="dropdown-content bg-base-100 rounded-box z-[1] w-52 p-2 shadow flex flex-col gap-2">

                        <li>
                            <button onClick={() => handleJobsFilter('all')} className="btn bg-blue-500 text-white hover:bg-blue-600 border-none rounded-lg w-full">
                                All
                            </button>
                        </li>

                        <li>
                            <button onClick={() => handleJobsFilter('remote')} className="btn bg-green-500 text-white hover:bg-blue-600 border-none rounded-lg w-full">
                                Remote
                            </button>
                        </li>

                        <li>
                            <button onClick={() => handleJobsFilter('onsite')} className="btn bg-green-500 text-white hover:bg-blue-600 border-none rounded-lg w-full">
                                Onsite
                            </button>
                        </li>
                    </ul>
                </details>
            </div>

            <div className="space-y-6">

                {
                    displayJobs.map(job => (

                        <div
                            key={job.id}
                            className="flex items-center justify-between border p-6 rounded-xl"
                        >
                            <div className="flex gap-6 items-center">

                                <img
                                    className="w-32 bg-gray-100 p-4 rounded-lg"
                                    src={job.logo}
                                    alt=""
                                />

                                <div>

                                    <h2 className="text-2xl font-bold">
                                        {job.job_title}
                                    </h2>

                                    <p className="text-gray-500 mt-2">
                                        {job.company_name}
                                    </p>

                                    <div className="flex gap-4 my-4">

                                        <button className="btn btn-outline btn-primary btn-sm">
                                            {job.remote_or_onsite}
                                        </button>

                                        <button className="btn btn-outline btn-primary btn-sm">
                                            {job.job_type}
                                        </button>
                                    </div>
                                    <div className="flex gap-6 text-gray-500">
                                        <p> {job.location}</p>
                                        <p> Salary: {job.salary}</p>
                                    </div>
                                </div>
                            </div>

                            <Link
                                to={`/job/${job.id}`}
                                className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                            >
                                View Details
                            </Link>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default AppliedJobs;