import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useLogoutMutation } from "../redux/api/userApiSlice.js";
import { removeUserInfo } from "../redux/features/userSlice.js";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard.jsx";

const Nav = () => {
  const user = useSelector((state) => state.userInfo.user);
  const [dashboard, setDashboard] = useState(false);
  // console.log("user   from nav", user);
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const [logout] = useLogoutMutation();
  const handleLogout = async () => {
    try {
      const user = await logout().unwrap();

      dispatch(removeUserInfo());
      navigateTo("/");

      toast.success("You are  now logged out!");
    } catch (error) {
      toast.error(error || error?.error || error?.status);
    }
  };
  return (
    <div className="flex  h-16 bg-gray-800 text-white items-center  md:gap-x-40 p-4 relative w-full     ">
      <div className="text-xl  font-bold underline underline-offset-2 decoration-2 md:text-nowrap  ">
        Team Desk!
      </div>
      <div className="flex  items-center  justify-between gap-x-1    w-[80%] ">
        {user && (
          <>
            <div className="border rounded-md w-[50%]   ">
              <input
                type="text"
                placeholder="Search  tasks "
                className="py-2.5 pl-4  md:w-full "
              />
            </div>

            <div className="flex  gap-x-2 md:gap-x-10">
              <button className=" " to="logout" onClick={handleLogout}>
                Logout
              </button>

              <div
                className="cursor-pointer "
                onClick={() => setDashboard((dashboard) => !dashboard)}
              >
                {user?.role === "Technical Staff"
                  ? "Staff Dashboard"
                  : `${user?.role} Dashboard`}
              </div>
            </div>
          </>
        )}
      </div>

      {user === null && (
        <div className="flex  gap-x-1 md:gap-x-10">
          <Link className="   " to="login">
            Login
          </Link>

          <Link className=" " to="register">
            Register
          </Link>
        </div>
      )}

      {dashboard && (
        <>
          {user?.role === "Admin" && (
            <Dashboard
              list={[
                { menuItem: "View All Users", itemLink: "" },
                { menuItem: "View All Teams", itemLink: "" },
                { menuItem: "View All Tasks", itemLink: "" },
              ]}
            />
          )}
          {user?.role === "Manager" && (
            <Dashboard
              list={[
                {
                  menuItem: "View All Teams",
                  itemLink: "/manager/viewMyTeams",
                },
                {
                  menuItem: "Create  Team",
                  itemLink: "/manager/createTeam",
                },
                { menuItem: "Create Task", itemLink: "/manager/createTask" },
              ]}
            />
          )}
          {user?.role === "Technical Staff" && (
            <Dashboard
              list={[
                { menuItem: "View  My Tasks", itemLink: "/staff/viewMyTasks" },
                { menuItem: "View  Task  Summary", itemLink: "/staff" },
              ]}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Nav;
