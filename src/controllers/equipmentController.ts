import { Request, Response } from "express";
import Equipment from "../Models/Equipment";

export const getEquipment = async (_: Request, res: Response) => {
  res.json(await Equipment.find());
};

export const addEquipment = async (req: Request, res: Response) => {
  res.json(await Equipment.create(req.body));
};

export const updateEquipment = async (req: Request, res: Response) => {
  res.json(await Equipment.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

export const deleteEquipment = async (req: Request, res: Response) => {
  res.json(await Equipment.findByIdAndDelete(req.params.id));
};
