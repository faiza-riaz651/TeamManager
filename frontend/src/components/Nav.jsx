import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="flex  h-16 bg-gray-800 text-white items-center  justify-between p-4">
      <div className="text-xl  font-bold underline underline-offset-2 decoration-2 md:text-nowrap  ">
        Team Desk!
      </div>

      <div className="border rounded-md ml-[4rem] md:w-[30%] md:ml-[25%]  mr-2 ">
        <input
          type="text"
          placeholder="Search  tasks "
          className="py-2.5 pl-4  md:w-full "
        />
      </div>

      <Link className="ml-auto mx-2  " to="login">
        Login
      </Link>

      <Link className="ml-auto mx-2  " to="register">
        Register
      </Link>

      <Link className="ml-auto mx-2  " to="login">
        Role Dashboard
      </Link>
    </div>
  );
};

export default Nav;
