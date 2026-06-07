import React from "react";
import { useState } from "react";
import authService from "../appwrite/auth";
import { useForm } from "react-hook-form";
import { Button, Input, Logo } from "./index";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/authSlice";
import { useDispatch } from "react-redux";

function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const create = async (data) => {
    setError("");
    try {
      const userData = await authService.createAccount(data);
      if (userData) {
        await authService.getCurrentUser();
        if (userData) {
          const cleanUserData = JSON.parse(JSON.stringify(userData));
          dispatch(login({ userData: cleanUserData }));
        }

        navigate("/");
      }
    } catch (error) {
      setError(error.message);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="mx-auto w-full max-w-lg bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl p-10 border border-white/20 shadow-lg">
        <div>
          <div className="mb-4 flex justify-center">
            <span className="inline-block w-full">
              <Logo width="100%" />
            </span>
          </div>
          <h2 className="text-center text-2xl font-bold leading-tight text-white">
            Sign up to your account
          </h2>

          <p className="text-center mt-3 text-base text-white/90">
            Already have account?&nbsp;
            <Link
              to="/login"
              className="font-medium text-blue-400 transition-all duration-200 hover:text-blue-300 hover:underline"
            >
              Sign In
            </Link>
          </p>
          {error && (
            <p className="text-red-300 mt-6 text-center font-medium text-sm">
              {error}
            </p>
          )}
          <form onSubmit={handleSubmit(create)} className="mt-8">
            <div className="space-y-5">
              <Input
                label="Email: "
                placeholder="Enter your email"
                type="email"
                {...register("email", {
                  required: true,
                  validate: {
                    matchPattern: (value) =>
                      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
                      "Email address must be valid",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-300 text-sm font-medium">
                  {errors.email.message}
                </p>
              )}
              <Input
                label="Password"
                placeholder="Enter your password"
                type="password"
                {...register("password", {
                  required: true,
                })}
              />
              <Input
                label="Name"
                placeholder="Enter your full name"
                type="text"
                {...register("name", {
                  required: true,
                })}
              />
              <Button type="submit" className="w-full">
                Create Account
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
