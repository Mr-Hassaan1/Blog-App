import { useFormik } from "formik";
import { useLocation, useNavigate } from "react-router-dom";
import { createPostSchema } from "../Components/Validation";
import { toast } from "sonner";

function CreatePosts() {
  const location = useLocation();
  const navigate = useNavigate();

  const editPost = location.state?.post;
  const editIndex = location.state?.index;

  const formik = useFormik({
    initialValues: {
      title: editPost ? editPost.title : "",
      content: editPost ? editPost.content : "",
    },
    validationSchema: createPostSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
      const currentUser = JSON.parse(localStorage.getItem("CurrentUser")) || {};

      if (editPost) {
        storedPosts[editIndex] = { ...storedPosts[editIndex], title: values.title, content: values.content };
        toast.success("Post updated successfully!");
      } else {
        storedPosts.push({ title: values.title, content: values.content, userEmail: currentUser.email });
        toast.success("Post created successfully!");
      }

      localStorage.setItem("posts", JSON.stringify(storedPosts));
      navigate("/dashboard");
    },
  });

  return (
    <div className="mt-7 flex justify-center">
      <div className="bg-white w-full max-w-3xl p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 underline decoration-red-400 decoration-4 underline-offset-8">
          {editPost ? "Edit Your Post" : "Create New Post"}
        </h1>

        <form onSubmit={formik.handleSubmit} className="space-y-9">
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter post title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full p-3 font-bold border border-gray-300 rounded-lg"
            />
            {formik.touched.title && formik.errors.title && (
              <p className="text-red-600 text-xs mt-1">{formik.errors.title}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Content
            </label>
            <textarea
              name="content"
              placeholder="Write your post here..."
              value={formik.values.content}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              rows={7}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
            {formik.touched.content && formik.errors.content && (
              <p className="text-red-600 text-xs mt-1">{formik.errors.content}</p>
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
