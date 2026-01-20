import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Blog } from "@/types/blog";

export default function BlogCard({ blog, onClick }: { blog: Blog; onClick: () => void }) {
  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={onClick}>
      <CardHeader>
        <CardTitle className="text-sm text-blue-600">{blog.category.join(", ")}</CardTitle>
        <CardTitle className="text-lg font-bold">{blog.title}</CardTitle>
        <CardDescription className="text-gray-600">{blog.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-gray-400">{new Date(blog.date).toLocaleDateString()}</p>
      </CardContent>
    </Card>
  );
}
