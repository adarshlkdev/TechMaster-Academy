import dbConnect, { Blog } from "@/lib/mongoose";
import DOMPurify from "isomorphic-dompurify";

async function getBlog(id: string) {
  await dbConnect();
  const blog = await Blog.findById(id);
  return blog;
}

const SingleBlogPage = async ({ params }: { params: { id: string } }) => {
  const blog = await getBlog(params.id);

  if (!blog) {
    return <div className="text-center mt-8">Blog not found</div>;
  }

  const sanitizedContent = DOMPurify.sanitize(blog.content);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
      </div>
    </div>
  );
};

export default SingleBlogPage;
