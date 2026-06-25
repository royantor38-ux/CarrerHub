const Statistics = () => {

    return (

        <div className="max-w-6xl mx-auto px-10 py-30">
            <div className="grid md:grid-cols-3 gap-10">
                <div className="md:col-span-2 space-y-10">


                    <div>

                        <h2 className="text-xl font-bold mb-4">Job Description</h2>

                        <p className="text-gray-600 leading-8">A company is looking for a passionate Frontend Developer to build modern, responsive, and user-friendly web applications. The ideal candidate should have strong knowledge of HTML, CSS, JavaScript, and React.js.</p>
                    </div>

                    <div>

                        <h2 className="text-2xl font-bold mb-4">Job Responsibilities</h2>

                        <ul className="list-disc pl-5 text-gray-600 space-y-2">
                            <li>Develop and maintain responsive web applications using React.js</li>
                            <li>Convert UI/UX designs into high-quality code</li>
                            <li>Work with REST APIs and integrate backend services</li>
                            <li>Optimize applications for maximum speed and scalability</li>
                            <li>Fix bugs and improve performance of existing features</li>
                            <li>Collaborate with backend developers and UI/UX designers</li>
                            <li>Ensure cross-browser and mobile responsiveness</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">Educational Requirements</h2>
                        <p className="text-gray-600 leading-8">Bachelor’s degree in Computer Science / Software Engineering or related field (preferred)
                            OR equivalent practical experience in frontend development
                            Strong understanding of web development fundamentals</p>
                    </div>

                    <div className="text-2xl font-bold mb-4">
                        <h2 className="text-xl">Experience Requirements</h2>

                        <p className="text-gray-600 leading-8">0–2 years experience (Freshers can apply)
                        </p>
                    </div>
                </div>

                <div>
                    <div className="bg-gray-200 p-6 rounded-xl shadow-sm space-y-5">
                        <h2 className="text-2xl font-bold mb-6 border-b pb-4">
                            Job Details
                        </h2>

                        <div className="space-y-3">

                            <div>
                                <p className="font-semibold">
                                    Salary :
                                    <span className="text-gray-600 font-normal ml-2">
                                        100K - 150K
                                    </span>
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold">
                                    Job Title :
                                    <span className="text-gray-600 font-normal ml-2">
                                        Frontend Developer
                                    </span>
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold border-b pb-4">
                                    Contact Information
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold">
                                    Phone :
                                    <span className="text-gray-600 font-normal ml-2">
                                        01750-000000
                                    </span>
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold">
                                    Email :
                                    <span className="text-gray-600 font-normal ml-2">
                                        info@gmail.com
                                    </span>
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold">
                                    Address :
                                    <span className="text-gray-600 font-normal ml-2">Dhanmondi32, Dhaka, Bangladesh
                                    </span>
                                </p>
                            </div>

                        </div>
                        <button className="w-full mt-8 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold duration-300">
                            Apply Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Statistics;