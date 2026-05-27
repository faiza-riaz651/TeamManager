import React, { useState } from "react";
import Select from "react-select";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ErrorHandler from "../../components/ErrorHandler.jsx";
import Loader from "../../components/Loader.jsx";
import { useAddTeamMembersMutation } from "../../redux/api/teamApiSlice.js";
import { useGetAllStaffQuery } from "../../redux/api/userApiSlice.js";

const AddTeamMembers = () => {
  const [teamMembers, setTeamMembers] = useState([]);

  const { state } = useLocation();
  const navigateTo = useNavigate();

  const team = state?.team;
  console.log(team);

  const { data: allStaffData } = useGetAllStaffQuery();

  const [addTeamMembers, { isLoading, error }] = useAddTeamMembersMutation();

  // staff NOT already in team
  const availableStaff = allStaffData?.filter(
    (staff) =>
      !team?.teamMembers?.some(
        (member) => member?._id?.toString() === staff?._id?.toString(),
      ),
  );

  const handleUpdateTeamMem = async (e) => {
    e.preventDefault();

    try {
      const updatedTeam = await addTeamMembers({
        _id: team?._id,
        teamMembers,
      }).unwrap();

      console.log(updatedTeam);

      toast.success("Team members added successfully");

      navigateTo(-1);
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.message ||
          error?.error ||
          "Something went wrong",
      );
    }
  };

  if (isLoading) return <Loader />;
  if (error) return <ErrorHandler error={error} />;

  return (
    <div className="bg-black/50 fixed flex flex-col items-center w-full h-full z-[1001] top-0 left-0 text-white gap-y-5">
      <div className="text-xl font-bold underline underline-offset-2 decoration-2 mt-20">
        Add Team Members
      </div>

      <form
        onSubmit={handleUpdateTeamMem}
        className="flex flex-col bg-gray-900 p-6 rounded-lg"
      >
        <div className="flex flex-col my-1 md:w-[25rem] w-[20rem]">
          <label htmlFor="teamMembers" className="text-lg font-semibold mb-2">
            Select Members:
          </label>

          <Select
            isMulti
            className="text-black"
            options={availableStaff?.map((mem) => ({
              value: mem._id,
              label: mem.name,
            }))}
            onChange={(selected) => {
              setTeamMembers(selected.map((item) => item.value));
            }}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-5 bg-white text-black py-2 rounded-md font-semibold hover:bg-gray-300"
        >
          {isLoading ? "Adding..." : "Add Members"}
        </button>
      </form>
    </div>
  );
};

export default AddTeamMembers;
