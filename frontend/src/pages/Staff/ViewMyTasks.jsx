import React from "react";
import { useGetTasksUnderStaffQuery } from "../../redux/api/taskApiSlice.js";
import TaskCard from "../Teams/TaskCard.jsx";
import Loader from "../../components/Loader.jsx";
import ErrorHandler from "../../components/ErrorHandler.jsx";

const ViewMyTasks = () => {
  const { data: allTasks, isLoading, error } = useGetTasksUnderStaffQuery();

  if (isLoading) return <Loader />;
  if (error) return <ErrorHandler error={error} />;

  return (
    <div>
      <div className="flex ml-2 mt-5  md:justify-center  text-lg  font-bold  text-gray-800  underline underline-offset-2 decoration-2 ">
        All Task Under You!
      </div>
      {allTasks?.map((task) => (
        <div className="flex flex-col md:items-center " key={task?._id}>
          <TaskCard task={task} />
        </div>
      ))}
    </div>
  );
};

export default ViewMyTasks;
