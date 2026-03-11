import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

function CreatePosts() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [validation, setValidation] = useState(false);

  const navigate = useNavigate();

  function handleFormSubmit(e) {
    e.preventDefault();
    setValidation(true);

    if (!title || !content) return;

    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    const currentUser = JSON.parse(localStorage.getItem("CurrentUser")) || {};

    storedPosts.push({ title, content, userEmail: currentUser.email });
    localStorage.setItem("posts", JSON.stringify(storedPosts));

    toast.success("Post created successfully!");
    navigate("/dashboard");
  }

  return (
    <div className="flex justify-center">
      <div className="bg-white w-full max-w-3xl p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 underline decoration-red-400 decoration-4 underline-offset-8">
          Create New Post
        </h1>

        <form onSubmit={handleFormSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
            {validation && !title && (
              <p className="text-red-600 text-xs mt-1">Title is required</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Content
            </label>
            <textarea
              placeholder="Write your post here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
            {validation && !content && (
              <p className="text-red-600 text-xs mt-1">Content is required</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-semibold transition shadow-md hover:shadow-lg"
          >
            Publish Post
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePosts;
