import React from "react";
import { useViewAllTeamsQuery } from "../../redux/api/teamApiSlice.js";
import { Link, useNavigate } from "react-router-dom";

const AllTeams = () => {
  const { data: allMyTeams } = useViewAllTeamsQuery();
  // console.log(allMyTeams);
  const navigateTo = useNavigate();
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
            <button
              className="border pl-1 border-white border-b-3  text-xl  font-semibold    underline underline-offset-2 decoration-2"
              onClick={() =>
                navigateTo(`/manager/allTasksByTeam/${team?._id}`, {
                  state: { team },
                })
              }
            >
              {team?.teamName}
            </button>
            <div className="border pl-1 border-white border-b-3">
              {team?.teamMembers?.map((mem, idx) => (
                <div>
                  {idx + 1}){mem?.name}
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
