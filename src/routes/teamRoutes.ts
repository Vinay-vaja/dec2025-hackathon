import express from "express";
import { getTeams, addTeam } from "../controllers/teamController";
const router = express.Router();

router.get("/", getTeams);
router.post("/", addTeam);

export default router;
