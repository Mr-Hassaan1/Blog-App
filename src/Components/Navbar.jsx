import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import DialogAlert from "./DialogAlert";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const handleLogoutBtn = () => {
    localStorage.removeItem("CurrentUser");
    navigate("/signin");
  };

  const activeClass = "bg-gray-700";

  return (
    <div className="flex min-h-screen">
      <div className="bg-gray-800 text-white p-13 flex flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-10">BlogPost</h1>

          <button
            onClick={() => navigate("/dashboard")}
            className={`block w-full text-left px-4 py-2 rounded-lg mb-3 hover:bg-gray-700 ${
              location.pathname === "/dashboard" ? activeClass : ""
            }`}
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/posts")}
            className={`block w-full text-left px-4 py-2 rounded-lg hover:bg-gray-700 ${
              location.pathname === "/posts" ? activeClass : ""
            }`}
          >
            Create Post
          </button>
        </div>

        <button
          onClick={() => setIsAlertOpen(true)}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <DialogAlert
        isOpen={isAlertOpen}
        onConfirm={handleLogoutBtn}
        onCancel={() => setIsAlertOpen(false)}
      />

       <DialogAlert
        isOpen={isAlertOpen}
        title="Logout Confirmation"
        message="Are you sure you want to logout?"
        onConfirm={handleLogoutBtn}
        onCancel={() => setIsAlertOpen(false)}
      />

      <div className="flex-1 p-10">
        <Outlet />
      </div>

    </div>
  );
}

export default Navbar;
