import React, { useState } from "react";
import { data, Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../store/authSlice";
import { Button, Input, Logo } from "./index";
import authService from "../appwrite/auth";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
// import Logo from "./index";
function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { register, handleSubmit } = useForm(); // handleSubmit is a keeywword which came from useform , and which is itself a method , so please do not create any other method of this name

  const [error, setError] = useState("");

  const login = async (data) => {
    setError("");
    try {
      try {
        await authService.logout();
      } catch (error) {}
      const session = await authService.login(data);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) {
          const serializableUser = JSON.parse(JSON.stringify(userData));
          dispatch(authLogin({ userData: serializableUser }));
        }

        // if (userData) dispatch(authLogin({ userData }));
        navigate("/");
      }
    } catch (error) {
      setError(error.message);
    }
  };
  return (
    <div className="flex items-center justify-center w-full min-h-screen">
      <div className="mx-auto w-full max-w-lg bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl p-10 border border-white/20 shadow-lg">
        <div className="mb-4 flex justify-center">
          <span className="inline-block w-full">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight text-white">
          Sign in to your account
        </h2>

        <p className="text-center mt-3 text-base text-white/90">
          Don&apos;t have any account?&nbsp;
          <Link
            to="/signup"
            className="font-medium text-blue-400 transition-all duration-200 hover:text-blue-300 hover:underline"
          >
            Sign Up
          </Link>
        </p>
        {error && (
          <p className="text-red-400 mt-6 text-center font-medium">{error}</p>
        )}
        <form onSubmit={handleSubmit(login)} className="mt-8">
          <div className="space-y-5">
            <Input
              label="Email: "
              placeholder="Enter your email"
              type="email"
              {...register("email", {
                required: "Email is required",
                validate: {
                  matchPattern: (value) =>
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
                    "Email address must be valid",
                },
              })}
            />
            <Input
              label="Password"
              placeholder="Enter your password"
              type="password"
              {...register("password", {
                required: true,
              })}
            />
            <Button type="submit" className="w-full">
              Login
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
