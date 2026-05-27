import React from "react";
import { useGetAllUsersQuery } from "../../redux/api/userApiSlice.js";
import Loader from "../../components/Loader.jsx";
import ErrorHandler from "../../components/ErrorHandler.jsx";

const AllUsers = () => {
  const { data: allUsers, isLoading, error } = useGetAllUsersQuery();
  console.log(allUsers);
  if (isLoading) return <Loader />;
  if (error) return <ErrorHandler error={error} />;

  return (
    <div className=" mt-8 md:ml-10  ml-2">
      <div className="md:text-center  text-gray-700  text-xl  font-bold  ml-6  underline underline-offset-2 decoration-2 my-5">
        All Users
      </div>
      <table className="border  ">
        <tr className="bg-gray-800 text-white">
          <th className="w-[15rem]  border p-3">Id</th>
          <th className="w-[15rem] border  p-3">Name</th>
          <th className="w-[15rem] border p-3">Email</th>
          <th className="w-[15rem] border p-3">Role</th>
        </tr>

        {allUsers?.map((user) => (
          <>
            <tr className=" ">
              <td className="w-[15rem] p-3 border pl-2">{user?._id}</td>
              <td className="w-[12rem] border pl-2">{user?.name}</td>
              <td className="w-[12rem] border pl-2">{user?.email}</td>
              <td className="w-[12rem] border pl-2">{user?.role}</td>
            </tr>
          </>
        ))}
      </table>
    </div>
  );
};

export default AllUsers;
