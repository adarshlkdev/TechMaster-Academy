import Link from "next/link";
import dbConnect, { Blog } from "@/lib/mongoose";

async function getBlogs() {
  await dbConnect();
  const blogs = await Blog.find({});
  return blogs;
}

const BlogsPage = async () => {
  const blogs = await getBlogs();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-center">Our Blogs</h1>
        <Link href="/create-blog" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
          Create Post
        </Link>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <div key={blog._id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-4">{blog.title}</h2>
              <Link href={`/blogs/${blog._id.toString()}`} className="text-blue-500 hover:underline">
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;
