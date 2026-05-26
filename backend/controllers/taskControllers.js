import Task from "../models/taskModel.js";

const createTask = async (req, res, next) => {
  try {
    const { taskName, dueDate, description, team, assignedTo, priority } =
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

export { createTask, deleteTask, updateTaskDeadline, updateTaskStatus };
