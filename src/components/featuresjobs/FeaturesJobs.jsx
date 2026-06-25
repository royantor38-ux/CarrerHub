import { useEffect, useState } from "react";
import Job from "../job/Job";

const Featuresjobs = () => {
const [jobs, setJobs] = useState([]);

const [dataLength, setDataLength] = useState(4);

    useEffect(() => {
        fetch('jobs.json')
            .then(res => res.json())
            .then(data => setJobs(data));
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-20">
            <div className="text-center mb-12">
                <div className="max-w-6xl mx-auto my-20">
                    <h2 className="text-5xl font-bold">
                        Featured Jobs: {jobs.length}
                    </h2>

                    <p className="mt-4 text-gray-500">
                        Explore thousands of job opportunities with all the information you need.
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {
                        jobs.slice(0, dataLength).map(job => (
                            <Job
                                key={job.id}
                                job={job}
                            />
                        ))
                    }

                </div>
                <div className={
                    dataLength === jobs.length
                    ? 'hidden'
                    : 'text-center mt-10'
                    }>
                    <button
                    onClick={() => setDataLength(jobs.length)} className="font-bold bg-blue-500 px-8 py-3 text-white rounded-lg">Show All Jobs</button>
                </div>
            </div>
        </div>
    );
};

export default Featuresjobs;