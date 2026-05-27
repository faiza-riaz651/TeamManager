import Task from "../models/taskModel.js";

const createTask = async (req, res, next) => {
  try {
    const { taskName, dueDate, description, team, priority, assignedTo } =
      req.body;

    const task = await Task.create({
      taskName,
      dueDate,
      description,
      team,
      assignedTo,
      priority,
    });

    if (!task) {
      return res
        .staus(400)
        .json({ message: "Error occured  while task creation" });
    }
    return res.status(200).send(task);
  } catch (error) {
    next(error);
  }
};

const updateTaskDeadline = async (req, res, next) => {
  try {
    console.log(req.body);
    const { dueDate } = req.body;
    const newTask = await Task.findOneAndUpdate(
      { _id: req.params._id },
      {
        dueDate,
      },
      { returnDocument: "after" },
    );
    if (!newTask) {
      return res
        .status(400)
        .json({ message: "Error   occured  while updating the deadline" });
    }
    return res.status(200).send(newTask);
  } catch (error) {
    next(error);
  }
};

const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const newTask = await Task.findOneAndUpdate(
      { _id: req.params._id },
      {
        status: status,
      },
      { returnDocument: "after" },
    );
    console.log(newTask);
    if (!newTask) {
      return res
        .status(400)
        .json({ message: "Error   occured  while updating the deadline" });
    }
    return res.status(200).send(newTask);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const newTask = await Task.findOneAndDelete({ _id: req.params._id });
    if (newTask?.deleteCount == 0) {
      return res
        .status(400)
        .json({ message: "Error   occured  while deleting the deadline" });
    }
    return res.status(200).json({ message: "Task  Deleted!" });
  } catch (error) {
    next(error);
  }
};

const viewAllTaskWithinTeam = async (req, res, next) => {
  try {
    const allTasksByTeam = await Task.find({ team: req.params.team }).populate(
      "assignedTo",
    );

    return res.status(200).send(allTasksByTeam);
  } catch (error) {
    next(error);
  }
};

const TasksUnderStaff = async (req, res, next) => {
  try {
    const allTasks = await Task.find({ assignedTo: req.user._id });
    if (allTasks.length === 0) {
      return res.status(200).json({ message: "No Tasks Under  You!" });
    }
    return res.status(200).send(allTasks);
  } catch (error) {
    next(error);
  }
};

const getATask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req?.params?._id }).populate(
      "assignedTo",
      "name",
    );
    if (!task) {
      return res.status(404).json({ message: "Task  Not  Found!" });
    }
    return res.status(200).send(task);
  } catch (error) {
    next(error);
  }
};
export {
  createTask,
  deleteTask,
  updateTaskDeadline,
  updateTaskStatus,
  viewAllTaskWithinTeam,
  TasksUnderStaff,
  getATask,
};
