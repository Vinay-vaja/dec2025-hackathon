import { Request, Response } from "express";
import MaintananceRequest from "../Models/MaintananceRequest";
import Equipment from "../Models/Equipment";

export const getRequests = async (_: Request, res: Response) => {
  res.json(await MaintananceRequest.find().populate("equipmentId"));
};

export const addRequest = async (req: Request, res: Response) => {
  const data = await MaintananceRequest.create(req.body);
  res.json(data);
};

export const updateRequest = async (req: Request, res: Response) => {
  res.json(await MaintananceRequest.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

export const updateRequestStatus = async (req: Request, res: Response) => {
  const updated = await MaintananceRequest.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });

  if (req.body.status === "Scrap" && updated?.equipmentId) {
    await Equipment.findByIdAndUpdate(updated.equipmentId, { isScrapped: true });
  }

  res.json(updated);
};
