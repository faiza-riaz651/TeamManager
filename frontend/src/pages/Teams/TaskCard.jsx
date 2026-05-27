import React from "react";
import moment from "moment";
import { Link } from "react-router-dom";
import { LuCircle } from "react-icons/lu";
import { useNavigate, useLocation } from "react-router-dom";

const TaskCard = ({ task }) => {
  const navigateTo = useNavigate();
  const { pathname } = useLocation();
  console.log(pathname);
  const parentPath = pathname.split("/").at(1);
  console.log(parentPath);

  return (
    <div
      className={` flex flex-col border-2 border-gray-500  rounded-lg w-[20rem] md:w-[23rem]   ml-6 mt-2 mb-2 shadow-lg  `}
      onClick={() => {
        if (parentPath === "manager")
          navigateTo(`/manager/taskdetail/${task?._id}`);
        if (parentPath === "staff")
          navigateTo(`/staff/taskdetail/${task?._id}`);
        // admin
      }}
    >
      <div className="flex items-start">
        <div className="mt-5 ml-2">
          <LuCircle className="text-blue-700  mt-2" size={26} />
        </div>
        <div className="flex flex-col m-4 ">
          <Link to={`taskdetail/${task._id}`} className="font-bold  underline">
            {task.name}
          </Link>

          <div className="flex justify-between w-[18rem] mt-2">
            <span>{task?.description}</span>
          </div>

          <div className="flex flex-col mt-9  gap-x-2">
            <div className="flex mb-2 items-center text-sm">
              <span className="font-semibold ">Added At:</span>
              <span className="text-blue-700 ml-2">
                {" "}
                {moment(task?.createdAt).format("MMMM Do YYYY")}
              </span>
            </div>
            <div className="flex text-sm">
              <span className="font-semibold ">Due At:</span>
              <span className="text-red-700 ml-2">
                {" "}
                {moment(task?.dueDate).format("MMMM Do YYYY, h:mm:ss a")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
