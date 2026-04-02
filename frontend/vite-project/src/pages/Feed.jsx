import { useEffect } from "react";

function Feed({ posts, setPosts }) {

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Posts</h1>

      {/* ✅ Correct place for conditional rendering */}
      {posts.length === 0 ? (
        <p>No posts yet</p>
      ) : (
        posts.map((post, index) => (
          <div key={index} style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "20px",
            width: "300px"
          }}>
            <img 
              src={post.image} 
              alt="post"
              style={{ width: "100%" }} 
            />
            <p>{post.caption}</p>
          </div>
        ))
      )}

    </div>
  );
}

export default Feed;