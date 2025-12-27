import { Request, Response } from "express";
import MaintenanceTeam from "../Models/MaintenanceTeam";

export const getTeams = async (_: Request, res: Response) => {
  res.json(await MaintenanceTeam.find());
};

export const addTeam = async (req: Request, res: Response) => {
  res.json(await MaintenanceTeam.create(req.body));
};
