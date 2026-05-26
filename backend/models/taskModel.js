import mongoose from "mongoose";
const { Schema } = mongoose;

const taskSchema = new mongoose.Schema({
  taskName: { type: String, required: true },
  dueDate: { type: Date, required: true },
  description: { type: String },
  priority: {
    type: String,
    enum: ["Extreme", "Moderate", "Low"],
    required: true,
  },

  assignedTo: { type: Schema.Types.ObjectId, ref: "User", required: true },
  team: { type: Schema.Types.ObjectId, ref: "Team", required: true },
  status: {
    type: String,
    enum: ["Completed", "In Progress", "Not Started"],
    default: "Not Started",
  },
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
