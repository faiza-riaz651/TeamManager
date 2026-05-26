import express from "express";
import { isAuthenticated, isManager } from "../middlewares/roleBasedAccess.js";
import {
  createTeam,
  addMemebrsToTeam,
  removeTeamMemeber,
  isTeamManager,
  deleteTeam,
} from "../controllers/teamControllers.js";
const teamRouter = express.Router();

teamRouter.route("/").post(isAuthenticated, isManager, createTeam);

teamRouter
  .route("/addMem/:_id")
  .put(isAuthenticated, isManager, isTeamManager, addMemebrsToTeam);

teamRouter
  .route("/removeMem/:_id")
  .put(isAuthenticated, isManager, isTeamManager, removeTeamMemeber);

teamRouter
  .route("/team/:_id")
  .delete(isAuthenticated, isManager, isTeamManager, deleteTeam);

export default teamRouter;
