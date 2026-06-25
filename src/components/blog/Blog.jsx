import { Link } from "react-router-dom";
import { blogs } from "./blogsData";

const Blogs = () => {
    return (
        <div className="grid md:grid-cols-2 gap-6 w-11/12 mx-auto py-10">
            {blogs.map((blog) => (
                <div key={blog.id} className="border p-4 rounded-xl">
                    <img
                        src={blog.image}
                        className="w-full h-52 object-cover rounded-lg"
                    />

                    <h2 className="text-2xl font-bold mt-4">
                        {blog.title}
                    </h2>

                    <Link to={`/blogdetails/${blog.id}`}>
                        <button className="mt-4 bg-blue-500 text-white px-5 py-2 rounded">
                            Details
                        </button>
                    </Link>
                </div>
            ))}
        </div>
    );
};

export default Blogs;