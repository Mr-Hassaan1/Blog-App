import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "sonner";
import DialogAlert from "../Components/DialogAlert";

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("CurrentUser")) || {};

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    const userPosts = storedPosts.filter(
      (p) => p.userEmail === currentUser.email,
    );
    setPosts(userPosts);
  }, []);

  const handleDeleteClick = (index) => {
    setDeleteIndex(index);
    setDialogOpen(true);
  };

  const confirmDelete = () => {
    const updatedPosts = [...posts];
    updatedPosts.splice(deleteIndex, 1);
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
    toast.success("Post deleted!");
    setDialogOpen(false);
  };

  const handleEdit = (index) => {
    const post = posts[index];
    navigate("/posts", { state: { post, index } });
  };

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-4">
        <span className="text-3xl font-bold text-gray-800">
          Welcome,
          <span className="text-blue-600 ml-2">{currentUser.firstName}</span>
        </span>

        <button
          onClick={() => navigate("/posts")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md transition"
        >
          + New Post
        </button>
      </div>

      <h1 className="text-2xl font-bold mb-6 text-gray-800 underline decoration-red-400 decoration-4 underline-offset-8">
        Dashboard
      </h1>

      {posts.length === 0 ? (
        <div className="p-10 rounded-3xl shadow border text-center">
          <h2 className="text-3xl font-bold text-gray-700">No Posts Yet</h2>
          <p className="text-gray-500 mt-3 text-xl">
            Create your first blog post
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap -mx-4 gap-8">
          {posts.map((post, index) => (
            <div
              key={index}
              className="group relative w-full px-4 py-6 rounded-2xl shadow border border-gray-300 transition duration-300 hover:shadow-xl hover:scale-103"
            >
              <div className="border border-gray-300 rounded-lg p-3 mb-4 bg-gray-100">
                <p
                  className="text-lg font-bold text-gray-800 line-clamp-1"
                  title={post.title}
                >
                  {post.title}
                </p>
              </div>
              
              <div className="border border-gray-300 rounded-lg p-4 bg-white h-40 overflow-y-auto">
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </p>
              </div>

              <div className="absolute top-4 right-4 flex gap-3 ">
                <button
                  onClick={() => handleEdit(index)}
                  className="text-blue-400 hover:text-blue-600 hover:cursor-pointer"
                >
                  <FaEdit />
                </button>

                <button
                  onClick={() => handleDeleteClick(index)}
                  className="text-red-400 hover:text-red-600 hover:cursor-pointer"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <DialogAlert
        isOpen={dialogOpen}
        title="Delete Post"
        message="Are you sure you want to delete this post?"
        onConfirm={confirmDelete}
        onCancel={() => setDialogOpen(false)}
      />
    </div>
  );
}

export default Dashboard;
