import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Logo } from "../components";
import { useSelector } from "react-redux";

const LoginPopup = () => {
  const { loginError } = useSelector((state) => state.auth);
 

  

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/80 backdrop-blur-sm z-50">
      
      <div className="bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] border border-slate-700 rounded-2xl p-6 w-[90%] max-w-sm text-white text-center shadow-2xl transition-all duration-300">
        
        {/* Logo */}
        <div className="flex flex-col gap-2 items-center mb-8">
          <div className="p-3 rounded-full bg-[#1f1f1f] shadow-md">
            <Logo size="30" />
          </div>
        </div>

        {/* Error */}
        {loginError && (
          <p className="text-red-400 text-sm mb-4 bg-red-500/10 border border-red-500/30 p-2 rounded-md">
            {loginError}
          </p>
        )}

        {/* Heading */}
        <p className="text-lg font-semibold mb-4">
          Login or Signup to continue
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <Link to="/login">
            <Button className="bg-purple-500 hover:bg-purple-600 w-full py-2 px-4 font-semibold text-lg rounded-lg transition-all duration-200 shadow-md hover:shadow-purple-500/40">
              Login
            </Button>
          </Link>

          <Link to={"/signup"}>
            <Button className="bg-green-500 hover:bg-green-600 w-full py-2 px-4 font-semibold text-lg rounded-lg transition-all duration-200 shadow-md hover:shadow-green-500/40">
              Sign up
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;