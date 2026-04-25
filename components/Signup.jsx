import React from "react";
import { Logo, Button, Input } from "./index";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { createAccount, userLogin } from "../store/Slices/authSlice.js";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import LoginSkeleton from "../skeleton/loginSkeleton.jsx";
import GetImagePreview from "./GetImagePreview.jsx";

function SignUp() {
  const {
    handleSubmit,
    register,
    control,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.auth?.loading);

  const submit = async (data) => {
    const response = await dispatch(createAccount(data));
    if (response?.payload?.success) {
      const username = data?.username;
      const password = data?.password;

      const loginResult = await dispatch(
        userLogin({ username, password })
      );

      if (loginResult?.type === "login/fulfilled") {
        navigate("/terms&conditions");
      } else {
        navigate("/login");
      }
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
          <h2 className="text-xl font-semibold mt-3">Create Account</h2>
          <p className="text-gray-400 text-sm">
            Signup to get started
          </p>
        </div>

        <form
          onSubmit={handleSubmit(submit)}
          className="space-y-4 text-sm w-full"
        >
          {/* Cover + Avatar */}
          <div className="w-full relative h-28 bg-[#222222] rounded-lg overflow-hidden">
            <GetImagePreview
              name="coverImage"
              control={control}
              className="w-full h-28 object-cover"
              cameraIcon
            />

            <div className="absolute left-2 bottom-2 rounded-full border-2 border-white">
              <GetImagePreview
                name="avatar"
                control={control}
                className="object-cover rounded-full h-20 w-20"
                cameraIcon={true}
                cameraSize={20}
              />
            </div>
          </div>

          {errors.avatar && (
            <p className="text-red-400 text-xs">{errors.avatar.message}</p>
          )}

          {/* Inputs */}
          <Input
            label="Username"
            type="text"
            placeholder="Enter username"
            {...register("username", {
              required: "username is required",
            })}
          />
          {errors.username && (
            <p className="text-red-400 text-xs">{errors.username.message}</p>
          )}

          <Input
            label="Email"
            type="email"
            placeholder="Enter email"
            {...register("email", {
              required: "email is required",
            })}
          />
          {errors.email && (
            <p className="text-red-400 text-xs">{errors.email.message}</p>
          )}

          <Input
            label="Fullname"
            type="text"
            placeholder="Enter fullname"
            {...register("fullName", {
              required: "fullName is required",
            })}
          />
          {errors.fullName && (
            <p className="text-red-400 text-xs">{errors.fullName.message}</p>
          )}

          <Input
            label="Password"
            type="password"
            placeholder="Enter password"
            {...register("password", {
              required: "password is required",
            })}
          />
          {errors.password && (
            <p className="text-red-400 text-xs">{errors.password.message}</p>
          )}

          {/* Button */}
          <Button
            type="submit"
            bgColor="bg-purple-500"
            className="w-full py-2 text-lg font-semibold rounded-lg hover:bg-purple-600 transition-all duration-200 shadow-md hover:shadow-green-800"
          >
            Signup
          </Button>

          {/* Footer */}
          <p className="text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              to={"/login"}
              className="text-purple-400 hover:text-purple-300"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignUp;