import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import { store } from "./redux/store.js";
import Register from "./pages/Users/Register.jsx";
import Login from "./pages/Users/Login.jsx";
import CreateTeam from "./pages/Teams/CreateTeam.jsx";
import Manager from "./pages/Teams/Manager.jsx";
import AllTeams from "./pages/Teams/AllTeams.jsx";
import CreateTask from "./pages/Teams/CreateTask.jsx";
import AllTasksInATeam from "./pages/Teams/AllTasksInATeam.jsx";
import Staff from "./pages/Staff/Staff.jsx";
import ViewMyTasks from "./pages/Staff/viewMyTasks.jsx";
import TaskDetail from "./pages/Teams/TaskDetail.jsx";
import TaskSmmary from "./pages/Teams/TaskSummary.jsx";
import AddTeamMembers from "./pages/Teams/AddTeamMembers.jsx";
import Admin from "./pages/Admin.jsx/Admin.jsx";
import AllUsers from "./pages/Admin.jsx/AllUsers.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/register", element: <Register /> },
      { path: "/login", element: <Login /> },
      {
        path: "/staff",
        element: <Staff />,
        children: [
          { index: true, element: <TaskSmmary /> },
          { path: "viewMyTasks", element: <ViewMyTasks /> },
          { path: "taskdetail/:task", element: <TaskDetail /> },
        ],
      },
      {
        path: "/admin",
        element: <Admin />,
        children: [
          { index: true, element: <AllUsers /> },
          {
            path: "viewMyTeams",
            element: <AllTeams />,
          },
          {
            path: "allTasksByTeam/:team",
            element: <AllTasksInATeam />,
          },
        ],
      },
      {
        path: "/manager",
        element: <Manager />,
        children: [
          {
            path: "createTeam",
            element: <CreateTeam />,
          },
          { path: "addMembers", element: <AddTeamMembers /> },
          {
            path: "viewMyTeams",
            element: <AllTeams />,
          },
          {
            path: "allTasksByTeam/:team",
            element: <AllTasksInATeam />,
          },
          {
            path: "createTask",
            element: <CreateTask />,
          },
          { path: "taskdetail/:task", element: <TaskDetail /> },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>,
);
