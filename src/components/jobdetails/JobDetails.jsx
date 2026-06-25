import { useParams, useLoaderData } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { saveJobApplication } from "../../utility/localstorage";

const JobDetails = () => {
    console.log("JobDetails Page Loaded");

    const jobs = useLoaderData();
    const { id } = useParams();


    const job = jobs.find(job => job.id === parseInt(id));

    if (!job) {
        return <h2 className="text-center text-3xl mt-10">Job Not Found</h2>;
    }

    const handleApplyJob = () => {
        saveJobApplication(job.id);
        toast.success("You have applied successfully!");
    };

    return (
        <div className="max-w-6xl mx-auto px-10 py-20">

            <h1 className="text-4xl font-bold text-center mb-10">
                Job Details
            </h1>

            <div className="grid md:grid-cols-3 gap-8">

                <div className="md:col-span-2">

                    <div className="bg-lime-100 shadow-sm rounded-xl p-6 space-y-5">

                        <div>
                            <span className="font-bold">
                                Job Description:
                            </span>{" "}
                            {job.job_description}
                        </div>

                        <div>
                            <span className="font-bold">
                                Job Responsibility:
                            </span>{" "}
                            {job.job_responsibility}
                        </div>

                        <div>
                            <span className="font-bold">
                                Educational Requirements:
                            </span>
                            <br />
                            {job.educational_requirements}
                        </div>

                        <div>
                            <span className="font-bold">
                                Experiences:
                            </span>
                            <br />
                            {job.experiences}
                        </div>

                    </div>

                </div>

                <div>

                    <div className="bg-gray-300 shadow-sm rounded-xl p-6">

                        <h2 className="text-2xl font-bold mb-4">
                            Job Details
                        </h2>

                        <hr className="mb-4" />

                        <p className="mb-3">
                            <span className="font-bold">Salary:</span>{" "}
                            {job.salary}
                        </p>

                        <p className="mb-3">
                            <span className="font-bold">Job Title:</span>{" "}
                            {job.job_title}
                        </p>

                        <p className="mb-3">
                            <span className="font-bold">Company:</span>{" "}
                            {job.company_name}
                        </p>

                        <p className="mb-3">
                            <span className="font-bold">Job Type:</span>{" "}
                            {job.job_type}
                        </p>

                        <p className="mb-5">
                            <span className="font-bold">Workplace:</span>{" "}
                            {job.remote_or_onsite}
                        </p>

                        <h2 className="text-2xl font-bold mb-4">
                            Contact Information
                        </h2>

                        <hr className="mb-4" />

                        <p className="mb-3">
                            <span className="font-bold">Phone:</span>{" "}
                            {job.contact_information.phone}
                        </p>

                        <p className="mb-3">
                            <span className="font-bold">Email:</span>{" "}
                            {job.contact_information.email}
                        </p>

                        <p className="mb-5">
                            <span className="font-bold">Address:</span>{" "}
                            {job.contact_information.address}
                        </p>

                        <button
                            onClick={handleApplyJob}
                            className="w-full bg-blue-500 text-white font-bold py-3 rounded-lg hover:bg-blue-600"
                        >
                            Apply Now
                        </button>

                    </div>

                </div>

            </div>

            <ToastContainer />
        </div>
    );

};

export default JobDetails;