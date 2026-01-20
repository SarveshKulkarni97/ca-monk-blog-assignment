import { useState } from "react";
import type { Blog } from "@/types/blog";
import BlogList from "@/components/BlogList";
import BlogDetail from "@/components/BlogDetail";
import { CreateBlogForm } from "@/components/CreateBlogForm";

interface HomeProps {
  blogs: Blog[];
}

export default function Home({ blogs }: HomeProps) {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 bg-gray-50 min-h-screen">
      
      {/* Left Panel: Create Blog + Blog List */}
      <div className="md:w-1/3 flex flex-col gap-4">
        <CreateBlogForm />
        <BlogList blogs={blogs} onSelect={setSelectedBlog} />
      </div>

      {/* Right Panel: Blog Detail */}
      <div className="md:w-2/3 bg-white p-6 rounded-lg shadow-md">
        {selectedBlog ? (
          <BlogDetail blog={selectedBlog} />
        ) : (
          <p className="text-gray-500 text-center mt-20">
            Select a blog to read
          </p>
        )}
      </div>

    </div>
  );
}
