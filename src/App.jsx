import { useEffect, useState } from "react";
import PostCard from "./PostCard";
function App() {
  const [data, setData] = useState({
    users: [],
    posts: [],
    comments: [],
  });

  useEffect(() => {
    async function fetchData() {
      const [users, posts, comments] = await Promise.all([
        fetch("https://jsonplaceholder.typicode.com/users").then(r => r.json()),
        fetch("https://jsonplaceholder.typicode.com/posts").then(r => r.json()),
        fetch("https://jsonplaceholder.typicode.com/comments").then(r => r.json()),
      ]);

      setData({ users, posts, comments });
    }

    fetchData();
  }, []);

  return (
    <div>
      {data.posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          users={data.users}
          comments={data.comments}
        />
      ))}
    </div>
  );
}

export default App