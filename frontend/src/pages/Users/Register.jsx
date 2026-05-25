import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useRegisterUserMutation } from "../../redux/api/userApiSlice.js";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/Loader.jsx";
import { useDispatch } from "react-redux";
import ErrorHandler from "../../components/ErrorHandler.jsx";
import { toast } from "react-toastify";
import { saveUserInfo } from "../../redux/features/userSlice.js";
// import
const Register = () => {
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const [registerUser, { isLoading, error, isError }] =
    useRegisterUserMutation();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const handleRegister = async (data) => {
    try {
      // console.log(data);

      const userData = {
        name: data?.username,
        email: data?.email,
        phoneNo: data?.phoneNo,
        password: data?.password,
        role: data?.role,
      };

      const user = await registerUser(userData).unwrap();

      dispatch(saveUserInfo(user?.data));
      navigateTo("/");

      toast.success("Account has been registered!");
    } catch (error) {
      toast.error(error || error?.error || error?.status);
    }
  };

  if (isLoading) {
    <Loader />;
  }
  if (error) {
    <ErrorHandler error={error} />;
  }
  return (
    <div
      className={`bg-gray-500  text-white flex flex-col justify-center md:items-center   h-[100vh] pt-2   `}
    >
      <div className="text-xl  font-bold  ml-6  underline underline-offset-2 decoration-2 mt-2">
        Sign up!
      </div>

      <form
        action=""
        onSubmit={handleSubmit(handleRegister)}
        className="flex flex-col  justify-center  md:items-center ml-6   w-[80%]  pb-2"
      >
        <div className="flex  flex-col my-1 w-[50%]">
          <label htmlFor="username" className="text-lg  font-semibold">
            Username
          </label>
          <div className="flex">
            <input
              type="text"
              name="username"
              className="border-2 py-1.5 border-white rounded-md focus:ring-2  w-[20rem] md:w-full"
              {...register("username", {
                required: { value: true, message: "Username is required" },
              })}
            />
            {errors?.username && (
              <span className="text-red-700  ml-2 text-xs self-end">
                {errors?.username?.message}
              </span>
            )}
          </div>
        </div>

        <div className="flex  flex-col my-1 w-[50%]">
          <label htmlFor="email" className="text-lg  font-semibold">
            Email
          </label>
          <div className="flex">
            <input
              type="email"
              name="email"
              className="border-2 py-1.5 border-white rounded-md focus:ring-2  w-[20rem] md:w-full"
              {...register("email", {
                required: { value: true, message: "email is required" },
              })}
            />
            {errors?.email && (
              <span className="text-red-700  ml-2 text-xs  self-end">
                {errors?.email?.message}
              </span>
            )}
          </div>
        </div>

        <div className="flex  flex-col my-1 w-[50%]">
          <label htmlFor="password" className="text-lg  font-semibold">
            Phone No
          </label>
          <div className="flex">
            <input
              type="number"
              className="border-2 py-1.5 border-white rounded-md focus:ring-2  w-[20rem] md:w-full"
              name="phoneNo"
              {...register("phoneNo", {
                required: { value: true, message: "PhoneNo is required" },
                maxLength: {
                  value: 11,
                  message: "Phone  No must be 11 digit long!",
                },
              })}
            />
            {errors?.phoneNo && (
              <span className="text-red-700  ml-2 text-xs  self-end">
                {errors?.phoneNo?.message}
              </span>
            )}
          </div>
        </div>

        <div className="flex  flex-col my-1 w-[50%]">
          <label htmlFor="password" className="text-lg  font-semibold">
            Password
          </label>
          <div className="flex">
            <input
              type="password"
              className="border-2 py-1.5 border-white rounded-md focus:ring-2  w-[20rem] md:w-full"
              name="password"
              {...register("password", {
                required: { value: true, message: "Password is required" },
              })}
            />
            {errors?.password && (
              <span className="text-red-700  ml-2 text-xs  self-end  ">
                {errors?.password?.message}
              </span>
            )}
          </div>
        </div>

        <div className="flex  flex-col my-1 w-[50%]">
          <label htmlFor="username" className="text-lg  font-semibold">
            Confirm Password
          </label>
          <div className="flex">
            <input
              type="password"
              name="cpass"
              className="border-2 py-1.5 border-white rounded-md focus:ring-2  w-[20rem] md:w-full"
              {...register("cpass", {
                required: { value: true, message: "Confirm  Your Password" },
              })}
            />
            {errors?.cpass && (
              <span className="text-red-700  ml-2 text-xs  self-end">
                {errors?.cpass?.message}
              </span>
            )}

            {watch("cpass") !== watch("password") && watch("cpass") !== "" && (
              <span className="text-red-700  ml-2 text-xs">
                2 password fields does not match!!
              </span>
            )}
          </div>
        </div>

        <div className="flex  flex-col my-1 w-[50%]">
          <label htmlFor="username" className="text-lg  font-semibold">
            Select Your Role:
          </label>
          <div className="flex">
            <select
              className="border-2 py-1.5 border-white rounded-md focus:ring-2  w-[20rem] md:w-full"
              name="role"
              {...register("role", {
                required: { value: true, message: "Enter Your Role!" },
              })}
            >
              <option value="Manager" className="text-black">
                Manager
              </option>
              <option value="Technical Staff">Technical Staff</option>
            </select>

            {errors?.role && (
              <span className="text-red-700  ml-2 text-xs  self-end">
                {errors?.role?.message}
              </span>
            )}
          </div>
        </div>
        <button className="p-3 text-lg font-semibold rounded-md bg-gray-800 mt-3 hover:bg-gray-200 hover:text-gray-800 w-[10rem] ml-2  md:mx-auto  ">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
