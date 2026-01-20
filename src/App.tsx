import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "@/api/blogs";
import Home from "@/pages/Home";

function App() {
  const {
    data: blogs = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) return <div className="p-4">Loading blogs...</div>;
  if (error) return <div className="p-4">Error loading blogs</div>;

  return <Home blogs={blogs} />;
}

export default App;
