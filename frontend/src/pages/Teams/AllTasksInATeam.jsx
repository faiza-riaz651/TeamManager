import React from "react";
import { useLocation } from "react-router-dom";
import { useGetAllTasksInTeamQuery } from "../../redux/api/taskApiSlice";
import Loader from "../../components/Loader";
import ErrorHandler from "../../components/ErrorHandler";
import TaskCard from "./TaskCard";

const AllTasksInATeam = () => {
  const { pathname, state } = useLocation();
  const teamId = pathname.split("/").at(-1);
  // console.log(pathname.split("/").at(-1));
  const {
    data: allTasks,
    isLoading,
    isError,
    error,
  } = useGetAllTasksInTeamQuery(teamId);
  // console.log(allTasks);
  // console.log(location);
  if (isLoading) {
    <Loader />;
  }
  if (error) {
    <ErrorHandler error={error} />;
  }

  return (
    <div>
      <div className="flex ml-2 mt-5  md:justify-center  text-lg  font-bold  text-gray-800  underline underline-offset-2 decoration-2 ">
        Tasks Undertaken By Team: {state?.team?.teamName}{" "}
      </div>
      {allTasks?.length === 0 ? (
        <div className="md:text-center ml-4">
          No Tasks Assigned To Team Yet!
        </div>
      ) : (
        <>
          {allTasks?.map((task) => (
            <div className="flex flex-col md:items-center " key={task?._id}>
              <TaskCard task={task} />
            </div>
          ))}{" "}
        </>
      )}
    </div>
  );
};

export default AllTasksInATeam;
