import person from "../../assets/user.png";

const Banner = () => {
    return (

        <div className="bg-[#f4f2ff]">
            <div className="max-w-6xl mx-auto px-5 py-16">
                <div className="grid md:grid-cols-2 items-center gap-10">
                    <div>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                            One Step <br />
                            Closer To Your <br />
                            <span className="text-blue-500">
                                Dream Job
                            </span>
                        </h1>
                        <p className="mt-6 text-gray-500 leading-7 max-w-lg">
                            Explore thousands of job opportunities with all the
                            information you need. Its your future.
                            Come find it. Manage all your job application
                            from start to finish.
                        </p>
                        <button className="mt-8 bg-blue-500 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"> Get Started</button>
                    </div>
                    
                    <div className="flex justify-center">
                        <img
                            src={person}
                            alt=""className="max-w-7xl" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;