import React from "react";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "../../redux/api/userApiSlice.js";
import { saveUserInfo } from "../../redux/features/userSlice.js";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/Loader.jsx";
import ErrorHandler from "../../components/ErrorHandler.jsx";

const Login = () => {
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const [login, { isLoading, error, isError }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const handleLogin = async (data) => {
    try {
      const userData = {
        email: data?.email,
        password: data?.password,
      };

      const user = await login(userData).unwrap();

      dispatch(saveUserInfo(user?.user));
      navigateTo("/");

      toast.success("You are noe logged in!");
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
      className={`bg-gray-500  text-white flex flex-col pt-10    h-[100vh] pt-2   `}
    >
      <div className="text-xl  font-bold  ml-10  underline underline-offset-2 decoration-2 mt-2">
        Sign in!
      </div>

      <form
        action=""
        onSubmit={handleSubmit(handleLogin)}
        className="flex flex-col  justify-center ml-10   w-[80%]  pb-2"
      >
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

        <button
          className="p-3 text-lg font-semibold rounded-md bg-gray-800 mt-3 hover:bg-gray-200 hover:text-gray-800 w-[10rem] ml-6  "
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
