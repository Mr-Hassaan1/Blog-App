import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import Dashboard from "./Pages/Dashboard";
import Navbar from "./Components/Navbar";
import CreatePosts from "./Pages/CreatePosts";
import ProtectedRoutes from "./Components/ProtectedRoutes";

function App() {
  return (
    <div>
        
        <Toaster richColors position="top-center" />
      
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />

        <Route element={<Navbar />}>
          <Route
            path="/dashboard"
            element={ 
              <ProtectedRoutes>
                <Dashboard />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/posts"
            element={
              <ProtectedRoutes>
                <CreatePosts />
              </ProtectedRoutes>
            }
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
