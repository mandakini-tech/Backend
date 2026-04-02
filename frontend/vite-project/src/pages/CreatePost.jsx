import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";

const CreatePost = ({ posts, setPosts }) => {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("SUBMIT CLICKED"); 
    if (!image || !caption) {
      alert("Please add image and caption");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("caption", caption);

      const res = await axios.post(
        "http://localhost:3000/posts",
        formData
      );

      // update frontend
      setPosts([res.data, ...posts]);

      navigate('/');

    } catch (err) {
      console.log(err);
      alert("Upload failed");
    }
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]); // ✅ send file, not base64
  };

  return (
    <section>
      <h1>Create Post</h1>

      <form onSubmit={handleSubmit}>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImageChange} 
        />

        <input 
          type="text"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Caption"
        />

        <button type="submit">Submit</button>
      </form>
    </section>
  );
};

export default CreatePost;