import React from "react";
import { useGetTasksUnderStaffQuery } from "../../redux/api/taskApiSlice.js";
import TaskCard from "../Teams/TaskCard.jsx";

const ViewMyTasks = () => {
  const { data: allTasks } = useGetTasksUnderStaffQuery();
  console.log("ttasks", allTasks);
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
