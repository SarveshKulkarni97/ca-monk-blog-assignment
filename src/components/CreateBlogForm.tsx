import { useState } from "react";
import { useCreateBlog } from "@/hooks/useCreateBlog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function CreateBlogForm() {
  const { mutate, isPending } = useCreateBlog();

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    content: "",
    coverImage: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    mutate({
      ...form,
      category: form.category.split(",").map((c) => c.trim()),
      date: new Date().toISOString(),
    });

    setForm({
      title: "",
      category: "",
      description: "",
      content: "",
      coverImage: "",
    });
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Create New Blog</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            name="title"
            placeholder="Blog Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <Input
            name="category"
            placeholder="Categories (comma separated)"
            value={form.category}
            onChange={handleChange}
            required
          />

          <Input
            name="coverImage"
            placeholder="Cover Image URL"
            value={form.coverImage}
            onChange={handleChange}
            required
          />

          <Textarea
            name="description"
            placeholder="Short description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <Textarea
            name="content"
            placeholder="Full blog content"
            value={form.content}
            onChange={handleChange}
            rows={6}
            required
          />

          <Button type="submit" disabled={isPending}>
            {isPending ? "Creating..." : "Create Blog"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
