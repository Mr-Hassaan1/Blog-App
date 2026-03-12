import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

function SignUp() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [formValidation, setFormValidation] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("CurrentUser");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormValidation(true);

    if (!firstName || !lastName || !email || !password || !confirmPassword)
      return;

    if (password !== confirmPassword) {
      toast.error("Password not matched!");
      return;
    }

    const newUser = { firstName, lastName, email, password };
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = storedUsers.find((u) => u.email === email);

    if (userExists) {
      toast.error("User already exists!");
      return;
    }

    storedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(storedUsers));
    toast.success("SignUp Successful!");
    navigate("/signin");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-300">
      <form
        className="bg-white p-8 rounded-2xl shadow-md w-110"
        onSubmit={handleSubmit}
      >
        <h2 className="text-center text-black text-3xl rounded mb-5">
          SignUp Page
        </h2>

        <div className="mb-4">
          <input
            type="text"
            placeholder="First Name"
            className="w-full p-2 border rounded"
            onChange={(e) => setFirstName(e.target.value)}
          />
          {formValidation && !firstName && (
            <p className="text-red-600 text-xs">First Name is required!</p>
          )}
        </div>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Last Name"
            className="w-full p-2 border rounded"
            onChange={(e) => setLastName(e.target.value)}
          />
          {formValidation && !lastName && (
            <p className="text-red-600 text-xs">Last Name is required!</p>
          )}
        </div>

        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            onChange={(e) => setEmail(e.target.value)}
          />
          {formValidation && !email && (
            <p className="text-red-600 text-xs">Email is required!</p>
          )}
        </div>

        <div className="mb-4">
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
            onChange={(e) => setPassword(e.target.value)}
          />
          {formValidation && !password && (
            <p className="text-red-600 text-xs">Password is required!</p>
          )}
        </div>

        <div className="mb-4">
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full p-2 border rounded"
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {formValidation && !confirmPassword && (
            <p className="text-red-600 text-xs">
              Confirm password is required!
            </p>
          )}
          {formValidation &&
            password &&
            confirmPassword &&
            password !== confirmPassword && (
              <p className="text-red-600 text-xs">Passwords do not match!</p>
            )}
        </div>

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
