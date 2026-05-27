import React from "react";
import { Link } from "react-router-dom";

const Dashboard = ({ list }) => {
  return (
    <div className="absolute top-16 right-2 z-50 w-[15rem] bg-gray-300  text-gray-900  shadow-lg rounded-md">
      {list.map((item) => (
        <Link
          to=""
          className="block w-full text-wrap p-2  font-semibold hover:bg-gray-600 hover:text-white hover:border  hover:rounded-md hover:underline  hover:underline-offset-2  hover:decoration-white"
          to={item?.itemLink}
        >
          {item?.menuItem}
        </Link>
      ))}
    </div>
  );
};

export default Dashboard;
