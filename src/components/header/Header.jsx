import { NavLink } from "react-router-dom";

const Header = () => {

    const links = (
        <>
            <li><NavLink to="/home" className="hover:text-blue-500 hover:underline">Home</NavLink></li>
            <li><NavLink to="/jobs" className="hover:text-blue-500 hover:underline">Jobs</NavLink></li>
            <li className="whitespace-nowrap hover:text-blue-500 hover:underline"><NavLink to="/applied">Applied Jobs</NavLink></li>
            <li><NavLink to="/statistics" className="hover:text-blue-500 hover:underline">Statistics</NavLink></li>
            <li><NavLink to="/blogs" className="hover:text-blue-500 hover:underline">Blogs</NavLink></li>

        </>
    );

    return (
        <div className="shadow-sm">

            <div className="
                max-w-6xl
                mx-auto
                px-20
                py-5
                flex
                items-center
                justify-between
            ">

                <div className="w-1/3">
                    <a className="text-3xl text-black font-bold" onClick={() =>history.go("/")}>CareerHub</a>
                </div>

                <div className="w-1/3 flex justify-center">
                    <ul className="flex gap-5 text-lg font-medium">
                        {links}
                    </ul>
                </div>

                <div className="w-1/3 flex justify-end">
                    <button className="font-bold btn bg-blue-500 text-white border-none hover:bg-green-600 px-5 py-2 rounded-lg">APPLY NOW
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Header;