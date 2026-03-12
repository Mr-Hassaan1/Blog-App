import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";


function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validation, setValidation] = useState(false);

  const navigate = useNavigate();

useEffect(() => {
  localStorage.removeItem("CurrentUser");
}, []);


  const handleSubmit = (e) => {
    e.preventDefault();
    setValidation(true);

    if (!email || !password) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (foundUser) {
      localStorage.setItem("CurrentUser", JSON.stringify(foundUser));
      toast.success("Login Successful!");
      navigate("/dashboard");
    } else {
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-300">
      <form
        className="bg-white p-8 rounded-2xl shadow-md w-110"
        onSubmit={handleSubmit}
      >
        <h2 className="text-center text-black text-3xl rounded mb-5">
          SignIn Page
        </h2>

        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            onChange={(e) => setEmail(e.target.value)}
          />
          {validation && !email && (
            <p className="text-red-700 text-xs">Email must required</p>
          )}
        </div>

        <div className="mb-4">
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
            onChange={(e) => setPassword(e.target.value)}
          />
          {validation && !password && (
            <p className="text-red-700 text-xs">Password must required</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-xl hover:bg-blue-700 mt-3"
        >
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
