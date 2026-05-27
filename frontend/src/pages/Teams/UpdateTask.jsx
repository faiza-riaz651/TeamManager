import React, { useEffect } from "react";
import { LiaEdit } from "react-icons/lia";
import { toast } from "react-toastify";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import Loader from "../../components/Loader.jsx";
import ErrorHandler from "../../components/ErrorHandler.jsx";

const UpdateTask = ({ _id, task, useUpdateTaskMutation }) => {
  const { pathname } = useLocation();
  const parentPath = pathname?.split("/").at(1);
  const [update, setUpdate] = useState(false);
  const [dueDate, setDuedate] = useState(task?.dueDate || "");
  const [status, setStatus] = useState(task?.status || "");

  useEffect(() => {
    if (task) {
      // setName(task.name || "");
      setDuedate(task.dueDate || "");
      setStatus(task.status || "");
    }
  }, [task]);

  const [updateTaskStatus, { isLoading: loading, error: Error }] =
    useUpdateTaskMutation();
  const [updateTaskDeadline, { isLoading: loadingL, error: ErrorE }] =
    useUpdateTaskMutation();

  const handleUpdateTaskStatus = async () => {
    try {
      const updatedTask = await updateTaskStatus({
        _id,

        status,
      }).unwrap();
      console.log(updatedTask);
      toast.success(`Task ${task.taskName} is updated`);
      setUpdate(false);
    } catch (error) {
      toast.error(error?.message);
    }
  };
  const handleUpdateTaskDeadline = async () => {
    try {
      const updatedTask = await updateTaskDeadline({
        _id,
        dueDate,
      }).unwrap();
      console.log(updatedTask);
      toast.success(`Task ${task.taskName} is updated`);
      setUpdate(false);
    } catch (error) {
      toast.error(error?.message);
    }
  };

  // console.log("updated task name:", name);
  if (isLoading || loading) return <Loader />;
  if (error || errorE) return <ErrorHandler error={error} />;
  return (
    <div>
      <LiaEdit
        className="bg-gray-800 rounded-md text-white"
        size={34}
        onClick={() => {
          setUpdate(true);
        }}
      />

      {update && (
        <div
          className="bg-black/50 fixed flex items-center justify-center w-full h-full bg-black/80  z-[1001] top-0 left-0 "
          onClick={() => setUpdate(false)}
        >
          <div
            className="ml-65 w-[50rem] mr-3 border border-gray-500 rounded-lg bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <h1 className="font-bold ml-4 my-1 text-lg underline decoration-2 decoration-red-500 underline-offset-3">
              Update Task
            </h1>
            <form className="ml-4">
              <div className="flex  my-6 justify-between w-[75%] ">
                {parentPath === "staff" && (
                  <div className="flex border border-gray-400 p-2 rounded-md">
                    <label htmlFor="status" className="font-semibold mr-3  ">
                      Status:
                    </label>
                    <select
                      name="status"
                      id=""
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="">Choose Status</option>
                      <option value="Complete">Complete</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Not Started">Not Started</option>
                    </select>
                  </div>
                )}
              </div>
              {parentPath === "manager" && (
                <div className="my-2 border border-gray-400 p-2 w-[75%] rounded-md">
                  <label htmlFor="duedate" className="font-semibold mr-3 ">
                    Due At:
                  </label>
                  <input
                    type="datetime-local"
                    value={dueDate}
                    onChange={(e) => setDuedate(e.target.value)}
                  />
                </div>
              )}

              <button
                type="button"
                className="bg-gray-800 text-white py-3 px-8 border-none rounded-lg hover:outline-2 hover:outline-gray-800 hover:outline-offset-2 mb-4 font-semibold"
                onClick={() => {
                  parentPath === "manager" && handleUpdateTaskDeadline();
                  parentPath === "staff" && handleUpdateTaskStatus();
                }}
              >
                Update
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateTask;
