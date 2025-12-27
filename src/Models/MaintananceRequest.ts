import { Schema, model } from "mongoose";

const MaintenanceRequestSchema = new Schema({
  subject: String,
  equipmentId: { type: Schema.Types.ObjectId, ref: "Equipment" },
  requestType: { type: String, enum: ["Corrective", "Preventive"] },
  scheduledDate: Date,
  durationHours: Number,
  assignedTechnician: String,
  status: { type: String, enum: ["New", "In Progress", "Repaired", "Scrap"], default: "New" },
  createdAt: { type: Date, default: Date.now }
});

export default model("MaintenanceRequest", MaintenanceRequestSchema);
