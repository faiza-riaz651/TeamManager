import React from "react";
import { Outlet } from "react-router";

const Manager = () => {
  return (
    <div>
      <Outlet />
    </div>
  );
};

export default Manager;
