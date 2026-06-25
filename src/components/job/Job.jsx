import { Link } from "react-router-dom";
import { AiOutlineDollar } from "react-icons/ai";
import { CiLocationOn } from "react-icons/ci";
// import Header from "../header/Header";


const Job = ({ job }) => {

    const {
        id,
        logo,
        job_title,
        company_name,
        location,
        salary,
        job_type,
        remote_or_onsite
    } = job;

    return (

        <div className="card card-compact bg-base-100 border border-gray-200 shadow-sm px-30 py-20 rounded-lg h-full">
            {/* <Header></Header> */}

            <div>
                <img
                    className="w-40 h-16 object-contain mb-6"
                    src={logo}
                    alt=""
                />
            </div>


            <div className="card-body items-start text-left space-y-3">

                <h2 className="card-title font-bold">{job_title}</h2>

                <p>{company_name}</p>

                <div className="flex gap-4 mt-2 flex-wrap">
                    <button className="px-5 py-2 font-bold border rounded text-blue-400">{remote_or_onsite}</button>

                    <button className="px-5 py-2 font-bold border rounded text-blue-400">{job_type}</button>
                </div>

                <div className="mt-4 flex items-start gap-5 justify-items-start w-full text-gray-600">

                    <div className="flex items-center whitespace-nowrap">
                        <CiLocationOn className="text-2xl " />
                        <p>{location}</p>
                    </div>

                    <div className="flex items-center whitespace-nowrap">
                        <AiOutlineDollar className="text-2xl  " />
                        <p>{salary}</p>
                    </div>
                </div>

                <div className="card-actions">

                    <Link to={`/job/${id}`}>
                        <button className="font-bold bg-blue-500 btn btn-primary px-5 py-2 text-white rounded-lg">View Details</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Job;