import type { Blog } from "@/types/blog";


export default function BlogDetail({ blog }: { blog: Blog }) {
  return (
    <div className="space-y-6">
      <img src={blog.coverImage} alt={blog.title} className="w-full h-60 object-cover rounded-lg shadow-md" />
      <div>
        <p className="text-orange-600 font-semibold">{blog.category.join(" | ")}</p>
        <h1 className="text-2xl font-bold mt-1">{blog.title}</h1>
        <p className="text-gray-500 text-sm">{new Date(blog.date).toLocaleDateString()}</p>
      </div>
      <p className="text-gray-700">{blog.description}</p>
      <p className="text-gray-800 whitespace-pre-line">{blog.content}</p>
      <div className="flex gap-2">
        {blog.category.map((tag) => (
          <span key={tag} className="text-blue-600 text-sm border border-blue-200 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
