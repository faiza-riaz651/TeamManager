import express from "express";
import {
  isAuthenticated,
  isStaff,
  isNotStaff,
  isManager,
} from "../middlewares/roleBasedAccess.js";
import {
  createTask,
  updateTaskDeadline,
  updateTaskStatus,
  deleteTask,
  TasksUnderStaff,
  viewAllTaskWithinTeam,
} from "../controllers/taskControllers.js";
const taskRouter = express.Router();

taskRouter.route("/").post(isAuthenticated, isManager, createTask);
taskRouter
  .route("/task/duedateUpdate/:_id")
  .put(isAuthenticated, isManager, updateTaskDeadline);
taskRouter
  .route("/task/statusUpdate/:_id")
  .put(isAuthenticated, isStaff, updateTaskStatus);
taskRouter.route("/task/:_id").delete(isAuthenticated, isManager, deleteTask);

taskRouter.route("/allTasks").get(isAuthenticated, isStaff, TasksUnderStaff);
taskRouter
  .route("/allTasksInTeam/:team")
  .get(isAuthenticated, isNotStaff, viewAllTaskWithinTeam);
export default taskRouter;
