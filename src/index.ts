import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import helmet from "helmet";
import { connectDB } from "./config/db";

import equipmentRoutes from "../src/routes/equipmentRoutes";
import teamRoutes from "../src/routes/teamRoutes";
import requestRoutes from "../src/routes/requestRoutes";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
// app.use(helmet());

connectDB();

app.use("/api/equipment", equipmentRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/requests", requestRoutes);

app.get("/", (_, res) => res.send("GearGuard backend running"));

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
