import React, { useEffect, useState } from "react";
// import UpdateTask from "./UpdateTask.jsx";
import moment from "moment";
import { toast } from "react-toastify";
import { MdOutlineDeleteForever } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { useGetATaskQuery } from "../../redux/api/taskApiSlice.js";
import {
  useUpdateTaskDeadlineMutation,
  useUpdateTaskStatusMutation,
  useDeleteATaskMutation,
} from "../../redux/api/taskApiSlice.js";
import { useLocation } from "react-router-dom";
import UpdateTask from "./UpdateTask.jsx";
import Loader from "../../components/Loader.jsx";
import ErrorHandler from "../../components/ErrorHandler.jsx";

const TaskDetail = () => {
  const navigateTo = useNavigate();
  const { pathname } = useLocation();
  const taskId = pathname?.split("/").at(-1);
  const { data: task, isError, error } = useGetATaskQuery(taskId);
  console.log(task);
  const parentPath = pathname?.split("/").at(1);
  const [deleteATask] = useDeleteATaskMutation();
  // console.log(task);
  const handleDelete = async (id) => {
    try {
      await deleteATask(id).unwrap();
      toast.success("Task Deleted!");
      navigateTo("/");
    } catch (error) {
      toast.error(error.message);
    }
  };
  if (isLoading) return <Loader />;
  if (error) return <ErrorHandler error={error} />;
  return (
    <>
      {task ? (
        <div className=" ml-1 flex flex-col border-2 border-gray-500 rounded-lg w-[27rem]  md:mx-auto   md:w-[70%]  mt-10  mr-3">
          <div className="flex justify-between mx-2 my-5 font-semibold">
            <h1 className="text-lg underline decoration-2 decoration-red-500 underline-offset-3 ">
              {task?.taskName}
            </h1>
          </div>
          <div className="flex flex-col ml-2">
            <div className="flex ">
              <span className="font-bold">Status:</span>
              <span
                className={`${task?.status === "Completed" && "text-green-600"} ${task?.status === "In Progress" && "text-yellow-600"} ${task?.status === "Not Started" && "text-red-600"} ml-2`}
              >
                {task?.status}
              </span>
            </div>
            <div className="flex">
              <span className="font-bold">Priority:</span>
              <span
                className={`${task?.priority === "Low" && "text-green-600"} ${task?.priority === "Moderate" && "text-yellow-600"} ${task?.priority === "Extreme" && "text-red-600"} ml-2`}
              >
                {task?.priority}
              </span>
            </div>
            <div className="flex">
              <span className="font-semibold ">Added At:</span>
              <span className="text-blue-700 ml-2">
                {" "}
                {moment(task?.createdAt).format("MMMM Do YYYY, h:mm:ss a")}
              </span>
            </div>
            <div className="flex ">
              <span className="font-semibold ">Due At:</span>
              <span className="text-red-700 ml-2">
                {" "}
                {moment(task?.dueDate).format("MMMM Do YYYY, h:mm:ss a")}
              </span>
            </div>
          </div>

          <div className="flex  mt-5 ml-2">
            <span className="font-bold ">Description:</span>
            <span className="ml-2">{task?.description}</span>
          </div>
          {parentPath === "manager" && (
            <div className="flex  mt-2 ml-2">
              <span className="font-bold ">Assigned To:</span>
              <span className="ml-2">{task?.assignedTo?.name}</span>
            </div>
          )}

          <div className="flex mt-30 justify-between w-[60%] mb-10 mr-4 self-end gap-x-2">
            {/* <UpdateTask id={task?._id} task={task} /> */}
            {parentPath === "manager" && (
              <div className="flex w-[60%]  justify-between  ">
                {/* <UpdateTask /> */}
                <UpdateTask
                  _id={task?._id}
                  task={task}
                  useUpdateTaskMutation={useUpdateTaskDeadlineMutation}
                />
                <MdOutlineDeleteForever
                  className="bg-gray-800  rounded-md text-white"
                  size={34}
                  onClick={
                    () => {
                      handleDelete(task?._id);
                    }
                    // navigateTo()
                  }
                />
              </div>
            )}
            {parentPath === "staff" && (
              <>
                <UpdateTask
                  _id={task?._id}
                  task={task}
                  useUpdateTaskMutation={useUpdateTaskStatusMutation}
                />
              </>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
};

export default TaskDetail;
