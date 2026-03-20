import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { signinSchema } from "../Components/Validation";
import { toast } from "sonner";
import { useEffect } from "react";

function SignIn() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("CurrentUser");
  }, []);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: signinSchema,
    onSubmit: (values) => {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const foundUser = users.find(
        (u) =>
          u.email === values.email &&
          u.password === values.password
      );

      if (foundUser) {
        localStorage.setItem("CurrentUser", JSON.stringify(foundUser));
        toast.success("Login Successful!");
        navigate("/dashboard");
      } else {
        toast.error("Invalid email or password");
      }
    },
  });

  return (
    <div className="flex items-center justify-center h-screen bg-gray-300">
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-110"
      >
        <h2 className="text-center text-3xl mb-5">SignIn Page</h2>

        {["email", "password"].map((field) => (
          <div className="mb-4" key={field}>
            <input
              type={field === "password" ? "password" : "text"}
              name={field}
              placeholder={field}
              value={formik.values[field]}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full p-2 border rounded"
            />

            {formik.touched[field] && formik.errors[field] && (
              <p className="text-red-600 text-xs">
                {formik.errors[field]}
              </p>
            )}
          </div>
        ))}

        <button className="w-full bg-blue-500 text-white p-2 rounded-xl mt-3">
          SignIn
        </button>

        <div className="flex gap-2 justify-center mt-3">
          <p>Don't have an account?</p>
          <Link to="/" className="text-blue-600 font-semibold">
            SignUp
          </Link>
        </div>
      </form>
    </div>
  );
}

export default SignIn;
