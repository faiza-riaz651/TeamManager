import express from "express";
import {
  isAuthenticated,
  isStaff,
  isManager,
} from "../middlewares/roleBasedAccess.js";
import {
  createTask,
  updateTaskDeadline,
  updateTaskStatus,
  deleteTask,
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
export default taskRouter;
