import { Schema, model } from "mongoose";

const EquipmentSchema = new Schema({
  name: String,
  serialNumber: String,
  purchaseDate: Date,
  warrantyInfo: String,
  location: String,
  department: String,
  ownerEmployee: String,
  maintenanceTeamId: { type: Schema.Types.ObjectId, ref: "MaintenanceTeam" },
  isScrapped: { type: Boolean, default: false }
});

export default model("Equipment", EquipmentSchema);
