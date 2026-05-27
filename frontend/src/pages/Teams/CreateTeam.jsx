import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/Loader.jsx";
import { useDispatch } from "react-redux";
import ErrorHandler from "../../components/ErrorHandler.jsx";
import { toast } from "react-toastify";
import Select from "react-select";
import { useGetAllStaffQuery } from "../../redux/api/userApiSlice.js";
import { useCreateTeamMutation } from "../../redux/api/teamApiSlice.js";

const CreateTeam = () => {
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const { data: allStaff } = useGetAllStaffQuery();
  const [createTeam, { isLoading, error }] = useCreateTeamMutation();
  // console.log(allStaff);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const handleCreateTeam = async (data) => {
    try {
      // console.log(data);
      const teamData = {
        teamName: data?.teamName,
        teamMembers: data?.teamMembers,
        description: data?.description,
      };

      const team = await createTeam(teamData).unwrap();
      navigateTo("/manager");

      toast.success("Team has been Created!");
      // console.log(teamData);
    } catch (error) {
      toast.error(error || error?.error || error?.status);
    }
  };

  if (isLoading) {
    <Loader />;
  }
  if (error) {
    <ErrorHandler error={error} />;
  }
  return (
    <div>
      <div
        className={`bg-gray-500  text-white flex flex-col justify-center md:items-center   h-[100vh] pt-2 w-full  `}
      >
        <div className="text-xl  font-bold  ml-6  underline underline-offset-2 decoration-2 mt-2">
          Create Team
        </div>

        <form
          action=""
          onSubmit={handleSubmit(handleCreateTeam)}
          className="flex flex-col  justify-center  md:items-center ml-6   w-[80%]  pb-2"
        >
          <div className="flex  flex-col my-1 w-[50%]">
            <label htmlFor="teamName" className="text-lg  font-semibold">
              Team Name
            </label>
            <div className="flex">
              <input
                type="text"
                name="teamName"
                className="border-2 py-1.5 border-white rounded-md focus:ring-2  w-[20rem] md:w-full"
                {...register("teamName", {
                  required: { value: true, message: "teamName is required" },
                })}
              />
              {errors?.teamName && (
                <span className="text-red-700  ml-2 text-xs self-end">
                  {errors?.teamName?.message}
                </span>
              )}
            </div>
          </div>

          <div className="flex  flex-col my-1 w-[50%]">
            <label htmlFor="description" className="text-lg  font-semibold">
              Description
            </label>
            <div className="flex">
              <input
                type="text"
                name="description"
                className="border-2 py-1.5 border-white rounded-md focus:ring-2  w-[20rem] md:w-full"
                {...register("description", {
                  required: { value: true, message: "description is required" },
                })}
              />
              {errors?.description && (
                <span className="text-red-700  ml-2 text-xs  self-end">
                  {errors?.description?.message}
                </span>
              )}
            </div>
          </div>

          <div className="flex  flex-col my-1 md:w-[50%] w-[10rem]">
            <label htmlFor="teamname" className="text-lg  font-semibold">
              Add Team Members:
            </label>
            <div className="flex">
              <Select
                name="mem"
                isMulti
                className="py-1.5
              w-[20rem] md:w-full  text-black"
                options={allStaff?.map((mem) => ({
                  value: mem._id,
                  label: mem.name,
                }))}
                onChange={(selected) => {
                  setValue(
                    "teamMembers",
                    selected.map((item) => item.value),
                  );
                }}
              />
            </div>
          </div>

          <div className="md:flex pb-2 flex-wrap">
            <button className="p-3 text-lg font-semibold rounded-md bg-gray-800 mt-3 hover:bg-gray-200 hover:text-gray-800 w-[10rem] ml-2   ">
              Create
            </button>
            <button
              className="p-3 text-lg font-semibold rounded-md bg-gray-800 mt-3 hover:bg-gray-200 hover:text-gray-800 w-[10rem] ml-2   "
              onClick={() => {
                navigateTo("/manager/viewMyTeams");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTeam;
