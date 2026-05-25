import { useEffect } from "react";
import { ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import { prevPath } from "./redux/features/pathSlice.js";
import { Outlet, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
function App() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(prevPath(pathname));
  }, [pathname]);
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
