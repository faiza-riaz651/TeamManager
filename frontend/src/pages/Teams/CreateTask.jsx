import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useCreateTaskMutation } from "../../redux/api/taskApiSlice";
import { Link, useNavigate } from "react-router-dom";
import { useViewAllTeamsQuery } from "../../redux/api/teamApiSlice.js";
import Loader from "../../components/Loader.jsx";
import ErrorHandler from "../../components/ErrorHandler.jsx";
const CreateTask = () => {
  const { data: allTeams } = useViewAllTeamsQuery();
  const [name, setName] = useState("");
  const [dueDate, setDuedate] = useState("");
  const [teamMem, setTeamMem] = useState(null);
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");

  const [team, setTeam] = useState("");
  const navigateTo = useNavigate();
  const allTeamMems = allTeams?.find(
    (item) => String(item._id) === String(team),
  )?.teamMembers;

  const [createTask, { isLoading, isError, error }] = useCreateTaskMutation();

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const taskData = {
        taskName: name,
        description: description,
        team: team,
        dueDate: dueDate,
        priority: priority,
        assignedTo: teamMem,
      };
      const task = await createTask(taskData).unwrap();
      toast.success(`${task.taskName} task is created`);
      navigateTo(`/manager`);
    } catch (error) {
      // console.log(error);
      toast.error(error?.status || error?.message || error?.error);
    }
  };
  if (isLoading) return <Loader />;

  if (isError) return <ErrorHandler error={error} />;
  return (
    <>
      {allTeams?.length > 0 ? (
        <div className="ml-4 md:ml-65  bg-gray-100 md:w-[60%]  w-[20rem]    mt-10 mr-3 border border-gray-500 rounded-lg ">
          <h1 className="font-bold ml-4 my-1 text-lg underline decoration-2 decoration-gray-500 underline-offset-3">
            Create Task
          </h1>
          <form className="ml-4" onSubmit={(e) => handleCreateTask(e)}>
            <div className="flex flex-col my-1">
              <label htmlFor="name" className="font-semibold ">
                Title
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-[75%] p-2 border border-gray-400 rounded-md mt-1"
              />
            </div>

            <div className="md:flex flex flex-wrap  my-6 justify-between w-[75%] ">
              <div className="flex my-1 border border-gray-400 p-2 rounded-md">
                <label htmlFor="priority" className="font-semibold mr-3 ">
                  Priority:
                </label>
                <select
                  name="priority"
                  id=""
                  // value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="">Choose Priority</option>
                  <option value="Extreme">Extreme</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              {/* <div>_______</div> */}
              <div className="flex my-1 rounded-md  items-center">
                <label htmlFor="assignTo" className="font-semibold mr-3 ">
                  Team:
                </label>
                <select
                  className="border text-black border-gray-400 p-2 rounded-md "
                  name="team"
                  id=""
                  // value={team}
                  onChange={(e) => setTeam(e.target.value)}
                >
                  <option value="">--Choose team--</option>
                  {allTeams?.length > 0 &&
                    allTeams.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat?.teamName}
                      </option>
                    ))}
                </select>
              </div>
            </div>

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

            <div className="my-2 flex flex-col">
              <label htmlFor="description" className="font-semibold mr-3">
                Task Description:
              </label>
              <textarea
                type="datetime-local"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-[75%] border border-gray-400 rounded-md my-1"
              ></textarea>
            </div>

            <div className="my-2" onClick={() => {}}>
              <label htmlFor="assignTo" className="font-semibold mr-3 ">
                Assign To:
              </label>
              <select
                className="border text-black border-gray-400 p-2 rounded-md w-[40%]"
                name="assignTo"
                id=""
                // value={teamMem}
                onChange={(e) => setTeamMem(e.target.value)}
              >
                <option value="">--Assign To--</option>
                {allTeamMems?.map((mem) => (
                  <option key={mem._id} value={mem._id}>
                    {mem.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="bg-gray-800 text-white py-3 px-8 border-none rounded-lg hover:outline-2 hover:outline-gray-800 hover:outline-offset-2 mb-4 font-semibold"
            >
              Create
            </button>
          </form>
        </div>
      ) : (
        <div className="ml-3 md:ml-65 ">
          {" "}
          You have to create a create team first...
          <Link
            to={`/manager/createTeam`}
            className="text-lg text-gray-800 font-semibold underline decoration-2 decoration-gray-800 underline-offset-2 "
          >
            Create team
          </Link>
        </div>
      )}
    </>
  );
};

export default CreateTask;
