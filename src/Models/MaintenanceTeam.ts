import { Schema, model } from "mongoose";

const MaintenanceTeamSchema = new Schema({
  teamName: String,
  members: [{ technicianName: String, email: String, avatar: String }]
});

export default model("MaintenanceTeam", MaintenanceTeamSchema);
