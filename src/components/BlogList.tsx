import BlogCard from "./BlogCard";
import type { Blog } from "@/types/blog";

export default function BlogList({ blogs, onSelect }: { blogs: Blog[]; onSelect: (blog: Blog) => void }) {
  return (
    <div className="flex flex-col gap-4">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} onClick={() => onSelect(blog)} />
      ))}
    </div>
  );
}
