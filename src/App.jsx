import React, { useEffect } from "react";
import { useState } from "react";
import authService from "./appwrite/auth";
import { login, logout } from "./store/authSlice";
import { useDispatch } from "react-redux";
import { Header, Footer } from "./components";
import { Outlet } from "react-router-dom";
function App() {
  // console.log(import.meta.env.VITE_APP_APPWRITE_URL);

  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((userData) => {
        if (userData) {
          const cleanUserData = JSON.parse(JSON.stringify(userData));
          dispatch(login({ userData: cleanUserData }));
        } else {
          dispatch(logout());
        }
      })
      .catch((error) => {
        console.log("No current user session active (Guest user).");
        dispatch(logout());
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  // 1. Show a clean loading state while checking the authentication status
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
        <h1 className="text-xl font-semibold text-white">Loading...</h1>
      </div>
    );
  }

  // 2. Render your layout normally once loading is false
  return (
    <div className="min-h-screen flex flex-col justify-between bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      <main className="flex-1">
        {/* React Router will inject your login/signup or home pages here */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
