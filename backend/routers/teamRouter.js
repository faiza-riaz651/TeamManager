import express from "express";
import {
  isAuthenticated,
  isManager,
  isAdmin,
} from "../middlewares/roleBasedAccess.js";
import {
  createTeam,
  addMemebrsToTeam,
  removeTeamMemeber,
  isTeamManager,
  viewMyTeams,
  allTeamsByAdmin,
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

teamRouter.route("/allMyTeams").get(isAuthenticated, isManager, viewMyTeams);

teamRouter.route("/allTeams").get(isAuthenticated, isAdmin, allTeamsByAdmin);

export default teamRouter;
