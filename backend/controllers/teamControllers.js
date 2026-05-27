import Team from "../models/teamModel.js";
import mongoose from "mongoose";
import Task from "../models/taskModel.js";

const isTeamManager = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params._id);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    if (team.teamManager.toString() === req.user._id.toString()) {
      return next();
    }

    return res.status(403).json({
      message: "Only team manager can add members",
    });
  } catch (error) {
    next(error);
  }
};

const createTeam = async (req, res, next) => {
  try {
    const { teamName, teamMembers, description } = req.body;

    const team = await Team.create({
      teamName,
      teamMembers,
      description,
      teamManager: req.user._id,
    });
    console.log(team);
    return res.status(201).send(team);
  } catch (error) {
    next(error);
  }
};

const addMemebrsToTeam = async (req, res, next) => {
  try {
    const { teamMembers } = req.body;
    const teamUpdate = await Team.findOneAndUpdate(
      { _id: req.params._id },

      {
        $addToSet: {
          teamMembers: {
            $each: teamMembers,
          },
        },
      },

      { returnDocumet: "after" },
    );

    return res.status(200).send(teamUpdate);
  } catch (error) {
    next(error);
  }
};

const removeTeamMemeber = async (req, res, next) => {
  try {
    const mems = await Team.findOneAndUpdate(
      { _id: req.params._id },
      {
        $pull: { teamMembers: req.body.member },
      },
      { returnDocument: "after" },
    );

    console.log(mems);

    const taskDel = await Task.deleteOne({
      assignedTo: req.body.member,
    });

    console.log(taskDel);

    return res.status(200).send(mems);
  } catch (error) {
    next(error);
  }
};

const deleteTeam = async (req, res, next) => {
  try {
    const teamDeleted = await Team.findOneAndDelete({ _id: req.params._id });
    // console.log(teamDeleted);
    return res.status(200).json({ message: "Team  has been deleted!" });
  } catch (error) {
    next(error);
  }
};

const viewMyTeams = async (req, res, next) => {
  try {
    const teams = await Team.find({ teamManager: req.user._id }).populate(
      "teamMembers",
      "name",
    );
    if (teams.length === 0) {
      return res.status(404).json({ message: "Not Teams Under You Yet!" });
    }
    return res.status(200).send(teams);
  } catch (error) {
    next(error);
  }
};

const allTeamsByAdmin = async (req, res, user) => {
  try {
    const teams = await Team.find({}).populate("teamMembers", "name");
    if (teams.length === 0) {
      return res.status(404).json({ message: "Not Teams Yet!" });
    }
    return res.status(200).send(teams);
  } catch (error) {
    next(error);
  }
};
const teamMem = async (req, res, next) => {
  try {
    const teamMems = await Team.find({ _id: req.params._id }).populate(
      "teamMembers",
    );
    if (teamMems.length === 0) {
      return res.status(404).json({ message: "Not One In Team!" });
    }

    return res.status(200).send(teamMems);
  } catch (error) {
    next(error);
  }
};

export {
  createTeam,
  addMemebrsToTeam,
  removeTeamMemeber,
  isTeamManager,
  deleteTeam,
  viewMyTeams,
  allTeamsByAdmin,
  teamMem,
};
