import { useParams } from "react-router-dom";
import { blogs } from "./blogsData";

const BlogDetails = () => {
    const { id } = useParams();

    const blog = blogs.find((b) => b.id === parseInt(id));

    return (
        <div className="w-10/12 mx-auto py-16 max-w-3xl">

            <h1 className="text-4xl font-bold mb-12 text-center leading-tight">
                {blog.title}
            </h1>

            <div className="mt-8">
                <p className="text-lg leading-8 whitespace-pre-line">
                    {blog.description}
                </p>
            </div>

        </div>
    );
};

export default BlogDetails;