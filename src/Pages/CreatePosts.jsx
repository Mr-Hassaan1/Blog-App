import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

function CreatePosts() {
  const location = useLocation();
  const navigate = useNavigate();

  const editPost = location.state?.post;
  const editIndex = location.state?.index;

  const [title, setTitle] = useState(editPost ? editPost.title : "");
  const [content, setContent] = useState(editPost ? editPost.content : "");
  const [validation, setValidation] = useState(false);

  useEffect(() => {
    if (!editPost) {
      setTitle("");
      setContent("");
    }
  }, [editPost]);

  function handleFormSubmit(e) {
    e.preventDefault();
    setValidation(true);
    if (!title || !content) return;

    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    const currentUser = JSON.parse(localStorage.getItem("CurrentUser")) || {};

    if (editPost) {
      storedPosts[editIndex] = { ...storedPosts[editIndex], title, content };
      toast.success("Post updated successfully!");
    } else {
      storedPosts.push({ title, content, userEmail: currentUser.email });
      toast.success("Post created successfully!");
    }

    localStorage.setItem("posts", JSON.stringify(storedPosts));
    navigate("/dashboard");
  }

  return (
    <div className="mt-7 flex justify-center">
      <div className="bg-white w-full max-w-3xl p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 underline decoration-red-400 decoration-4 underline-offset-8">
          {editPost ? "Edit Your Post" : "Create New Post"}
        </h1>

        <form onSubmit={handleFormSubmit} className="space-y-9">
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 font-bold border border-gray-300 rounded-lg"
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
              rows={7}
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
            {editPost ? "Update Post" : "Publish Post"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePosts;
