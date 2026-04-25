import React, { useState } from "react";
import { Logo, Button, Input } from "./index";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, userLogin } from "../store/Slices/authSlice.js";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import LoginSkeleton from "../skeleton/loginSkeleton.jsx";

function Login() {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, loginError } = useSelector((state) => state.auth);
  
  const submit = async (data) => {
    const isEmail = data.username.includes("@");
    const loginData = isEmail
      ? { email: data.username, password: data.password }
      : data;

    const response = await dispatch(userLogin(loginData));
    const user = await dispatch(getCurrentUser());

    if (user && response?.payload) {
      navigate("/");
    }
  };

  if (loading) {
    return <LoginSkeleton />;
  }

  return (
    <div className="w-full min-h-screen bg-[#0f0f0f] text-white flex justify-center items-center px-3">
      
      <div className="w-full max-w-md bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] border border-slate-700 rounded-2xl p-6 shadow-2xl">
        
        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-[#1f1f1f] rounded-full shadow-md">
            <Logo />
          </div>
          <h2 className="text-xl font-semibold mt-3">Welcome Back</h2>
          <p className="text-gray-400 text-sm">
            Login to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          
          <div>
            <Input
              label="Username / email"
              type="text"
              placeholder="example@gmail.com"
              {...register("username", {
                required: "username is required",
              })}
            />
            {errors.username && (
              <p className="text-red-400 text-xs mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <Input
              label="Password"
              type="password"
              placeholder="********"
              {...register("password", {
                required: "password is required",
              })}
            />
            {errors.password && (
              <p className="text-red-400 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Button */}
          <Button
            type="submit"
            bgColor="bg-purple-500"
            className="w-full py-2 text-lg font-semibold rounded-lg hover:bg-purple-500/40 transition-all duration-200 shadow-md hover:shadow-green-800"
          >
            Login
          </Button>

          {/* Footer */}
          <p className="text-center text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link
              to={"/signup"}
              className="text-purple-400 hover:text-purple-300 font-medium"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;