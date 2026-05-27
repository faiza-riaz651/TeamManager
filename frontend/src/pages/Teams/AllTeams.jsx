import React, { useState, useEffect } from "react";
import {
  useViewAllTeamsQuery,
  useGetAllTeamsByAdminQuery,
  useRemoveMemFromTeamMutation,
} from "../../redux/api/teamApiSlice.js";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { CiCircleMinus } from "react-icons/ci";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import Loader from "../../components/Loader.jsx";
import ErrorHandler from "../../components/ErrorHandler.jsx";

const AllTeams = () => {
  const { pathname } = useLocation();
  const parentPath = pathname?.split("/").at(1);
  const {
    data: managerTeams,
    refetch: managerRefetch,
    isLoading,
    error,
  } = useViewAllTeamsQuery(undefined, {
    skip: parentPath !== "manager",
  });

  const { data: adminTeams, refetch: adminRefetch } =
    useGetAllTeamsByAdminQuery(undefined, {
      skip: parentPath !== "admin",
    });

  // choose which data to use
  const allMyTeams = parentPath === "admin" ? adminTeams : managerTeams;

  const refetch = parentPath === "admin" ? adminRefetch : managerRefetch;

  const user = useSelector((state) => state.userInfo.user);
  // console.log(allMyTeams);
  const navigateTo = useNavigate();

  const [removeMemFromTeam] = useRemoveMemFromTeamMutation();
  const handleRemoveMem = async (teamId, memberId) => {
    try {
      await removeMemFromTeam({
        _id: teamId,
        member: memberId,
      }).unwrap();
      refetch();

      toast.success("Member removed from team");
    } catch (error) {
      console.log(error);

      toast.error(
        error?.data?.message || error?.message || "Something went wrong",
      );
    }
  };
  useEffect(() => {
    refetch();
  }, []);

  if (isLoading) return <Loader />;
  if (error) return <ErrorHandler error={error} />;
  return (
    <div className="bg-gray-600 h-screen  text-white">
      <div className="flex md:justify-center ml-4 pt-4 text-2xl  font-bold    underline underline-offset-2 decoration-2 ">
        All Teams
      </div>
      <div className="grid  border-3 rounded-md md:w-[80%]  w-[25rem] md:mx-auto    grid-cols-[minmax(5%,0.5fr)_minmax(10%,1fr)_minmax(20%,_2fr)]  md:grid-cols-[minmax(20px,200px)_minmax(200px,1fr)_minmax(4px,_2fr)] mt-10 auto-rows-[minmax(min-content,1fr)]  ">
        <div className="border-l text-lg  font-bold    underline underline-offset-2 decoration-2 pl-1 border-white border-b-3 ">
          Team Number
        </div>
        <div className="border-l text-lg  font-bold    underline underline-offset-2 decoration-2 pl-1   border-white border-b-3">
          Team Name
        </div>
        <div className="border-l text-lg  font-bold    underline underline-offset-2 decoration-2 pl-1 border-white border-b-3">
          Team Members
        </div>
        {allMyTeams?.map((team, idx) => (
          <>
            <div className="border  border-white border-b-3 pl-1">
              {idx + 1}
            </div>
            <div className="border pl-1 border-white border-b-3  ">
              <button
                className="text-xl  font-semibold    underline underline-offset-2 decoration-2"
                onClick={() => {
                  navigateTo(`/manager/allTasksByTeam/${team?._id}`, {
                    state: { team },
                  });
                }}
              >
                {team?.teamName}{" "}
              </button>
              {user?.role === "Manager" && (
                <button
                  className="py-1  text-sm rounded-sm  bg-gray-800  hover:bg-gray-200 hover:text-gray-800 md:ml-2  my-0.5 px-1 "
                  onClick={() =>
                    navigateTo("/manager/addMembers", {
                      state: { team: team },
                    })
                  }
                >
                  Add Members
                </button>
              )}
            </div>
            <div className="border pl-1 border-white border-b-3">
              {team?.teamMembers?.map((mem, idx) => (
                <div className="flex   items-center  flex-wrap  gap-x-1">
                  {idx + 1}){mem?.name}{" "}
                  {user?.role === "Manager" && (
                    <CiCircleMinus
                      size={22}
                      onClick={() => handleRemoveMem(team?._id, mem?._id)}
                    />
                  )}
                  {/* <CiCircleMinus
                    size={22}
                    onClick={() => handleRemoveMem(team?._id, mem?._id)}
                  /> */}
                </div>
              ))}
              {team?.teamMembers?.length === 0 && (
                <span>No Team Members yet!</span>
              )}
            </div>
          </>
        ))}
      </div>
    </div>
  );
};

export default AllTeams;
