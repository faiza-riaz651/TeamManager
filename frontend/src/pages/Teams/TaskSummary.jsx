import React, { useEffect } from "react";
import { useGetTasksUnderStaffQuery } from "../../redux/api/taskApiSlice";

import TaskSummaryChart from "./TaskSummaryChart";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Loader from "../../components/Loader";
import ErrorHandler from "../../components/ErrorHandler";
const TaskSmmary = () => {
  // const path = useSelector((state) => state.prevPathInfo);
  const {
    data: tasks = [],
    isLoading,
    isError,
    error,
  } = useGetTasksUnderStaffQuery();
  const completedTasks = tasks?.filter((task) => task.status === "Completed");
  const inProgressTasks = tasks?.filter(
    (task) => task.status === "In Progress",
  );
  const notStartedTasks = tasks?.filter(
    (task) => task.status === "Not Started",
  );
  const highTasks = tasks?.filter((task) => task.priority === "Extreme");
  const lowTasks = tasks?.filter((task) => task.priority === "Low");
  const moderateTasks = tasks?.filter((task) => task.priority === "Moderate");

  if (isLoading) return <Loader />;

  if (isError) return <ErrorHandler error={error} />;

  return (
    <div className="ml-4 w-[30rem] md:w-[50rem] mr-3 border-2 border-gray-400 rounded-lg flex flex-col mt-5 ">
      <div className="flex justify-between items-center mt-3 mb-5 ml-1">
        <h1 className="ml-4 font-bold text-lg  underline underline-offset-3 decoration-red-500 ">
          Tasks Summary
        </h1>
      </div>
      <TaskSummaryChart
        action="Status"
        actionValue={["Completed", "In Progress", "Not Started"]}
        countVal={[
          completedTasks.length,
          inProgressTasks.length,
          notStartedTasks.length,
        ]}
      />
      <TaskSummaryChart
        action="Priority"
        actionValue={["Extreme", "Moderate", "Low"]}
        countVal={[highTasks.length, moderateTasks.length, lowTasks.length]}
      />
    </div>
  );
};

export default TaskSmmary;
