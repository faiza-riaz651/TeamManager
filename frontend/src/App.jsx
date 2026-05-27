import { useEffect } from "react";
import { ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { prevPath } from "./redux/features/pathSlice.js";
import { Outlet, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import { useNavigate } from "react-router-dom";
function App() {
  const { pathname } = useLocation();
  const user = useSelector((state) => state.userInfo.user);
  console.log(user);
  const navigateTo = useNavigate();
  // {
  //   user?.role === "Technical Staff" && NavigateTo("/staff");
  // }
  let parentPath = pathname?.split("/").at(1);
  useEffect(() => {
    console.log("sdsssssssss", parentPath);
    {
      user?.role === "Technical Staff" &&
        parentPath !== "staff" &&
        navigateTo("/staff");
    }
    {
      user?.role === "Manager" &&
        parentPath !== "manager" &&
        navigateTo("/manager/viewMyTeams");
    }

    {
      user?.role === "Admin" && parentPath !== "admin" && navigateTo("/admin");
    }
  }, [user, parentPath, navigateTo]);
  return (
    <>
      <div>
        {pathname === "/register" ? null : <Nav />}
        {/* <Nav /> */}
        <Outlet />

        <ToastContainer />
      </div>
    </>
  );
}

export default App;
