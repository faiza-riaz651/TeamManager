import React from "react";

const ErrorHandler = ({ error }) => {
  console.log(error);
  return (
    <div className="flex justify-center mt-8 ">
      <div className="h-20 w-[70%] bg-[#e6e6fa] border-2  border-gray-600 text-gray-700 rounded-md  px-5 text-lg font-semibold">
        {error?.status}! {JSON.stringify(error?.data)}
      </div>
    </div>
  );
};

export default ErrorHandler;
