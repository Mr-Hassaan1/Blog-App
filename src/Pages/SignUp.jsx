import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { signupSchema } from "../Components/Validation";
import { toast } from "sonner";
import { useEffect } from "react";

function SignUp() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("CurrentUser");
  }, []);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: signupSchema,
    onSubmit: (values) => {
      const newUser = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
      };
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const userExists = storedUsers.find((u) => u.email === values.email);

      if (userExists) {
        toast.error("User already exists!");
        return;
      }

      storedUsers.push(newUser);
      localStorage.setItem("users", JSON.stringify(storedUsers));
      toast.success("SignUp Successful!");
      navigate("/signin");
    },
  });

  return (
    <div className="flex items-center justify-center h-screen bg-gray-300">
      <form
        className="bg-white p-8 rounded-2xl shadow-md w-110"
        onSubmit={formik.handleSubmit}
      >
        <h2 className="text-center text-black text-3xl rounded mb-5">
          SignUp Page
        </h2>

        {["firstName", "lastName", "email", "password", "confirmPassword"].map((field) => (
          <div className="mb-4" key={field}>
            <input
              type={
                field === "email"
                  ? "email"
                  : field === "password" || field === "confirmPassword"
                  ? "password"
                  : "text"
              }
              name={field}
              placeholder={
                field === "firstName"
                  ? "First Name"
                  : field === "lastName"
                  ? "Last Name"
                  : field === "confirmPassword"
                  ? "Confirm Password"
                  : field.charAt(0).toUpperCase() + field.slice(1)
              }
              value={formik.values[field]}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full p-2 border rounded"
            />
            {formik.touched[field] && formik.errors[field] && (
              <p className="text-red-600 text-xs">{formik.errors[field]}</p>
            )}
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-xl hover:bg-blue-700 mt-3 cursor-pointer"
        >
          SignUp
        </button>

        <div className="flex gap-2 justify-center mt-3">
          <p>Already have an account?</p>
          <Link to="/signin" className="text-blue-600 font-semibold">
            SignIn
          </Link>
        </div>
      </form>
    </div>
  );
}

export default SignUp;
