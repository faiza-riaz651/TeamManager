import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  teamName: { type: String, required: true, unique: true },
  teamManager: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    required: true,
  },
  teamMembers: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: "User",
    required: true,
  },
  description: { type: String, maxLen: 200, required: true },
});

const Team = mongoose.model("Team", teamSchema);
export default Team;
