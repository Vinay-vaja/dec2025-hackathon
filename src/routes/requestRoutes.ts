import express from "express";
import { getRequests, addRequest, updateRequest, updateRequestStatus } from "../controllers/requestController";
const router = express.Router();

router.get("/", getRequests);
router.post("/", addRequest);
router.put("/:id", updateRequest);
router.put("/:id/status", updateRequestStatus);

export default router;
