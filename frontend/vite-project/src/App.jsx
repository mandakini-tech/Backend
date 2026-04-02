import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Feed from "./pages/Feed";
import CreatePost from "./pages/CreatePost";

function App() {
  const [posts, setPosts] = useState([]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Feed posts={posts} setPosts={setPosts} />} />
        <Route path="/CreatePost" element={<CreatePost posts={posts} setPosts={setPosts} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;