import { useLoaderData } from "react-router-dom";
import Job from "../job/Job";

const Jobs = () => {

    const jobs = useLoaderData();

    return (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {
                jobs.map(job => (

                    <Job
                        key={job.id}
                        job={job}
                    ></Job>

                ))
            }

        </div>
    );
};

export default Jobs;