import { useQuery } from "@tanstack/react-query";
import { NavLink } from "react-router";

const Post = () => {
  const {
    isPending,
    isError,
    error,
    data: posts,
  } = useQuery({
    queryKey: ["post"],
    queryFn: async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      return res.json();
    },
  });

  if (isPending) {
    return <span className="loading loading-spinner text-primary"></span>;
  }
  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div className="max-w-7xl mx-auto bg-zinc-100 shadow min-h-screen p-6 dark:text-neutral-200 dark:bg-neutral-600">
      <nav className="flex justify-center">
        <ul className="list-none flex gap-10">
          <li>
            <NavLink to="/">Home(User)</NavLink>
          </li>
          <li>
            <NavLink to="/post">Post</NavLink>
          </li>
        </ul>
      </nav>
      <h2 className="text-center text-3xl font-medium mb-5">
        <span className="underline underline-offset-4">TanStack Query</span>{" "}
        (formerly known as React Query) is often described as the missing
        data-fetching library for web applications, but in more technical terms,
        it makes fetching, caching, synchronizing and updating server state in
        your web applications a breeze.
      </h2>
      <div className="grid grid-cols-3 gap-4">
        {posts.map((post) => (
          <div key={post.id} className="border p-2">
            <h2 className="text-3xl">Title: {post.title}</h2>
            <p>Desc: {post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Post;
