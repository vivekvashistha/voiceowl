import express from "express";
import { transcribeMock } from "../controllers/transcribeController";

const router = express.Router();
router.post("/transcribe", transcribeMock);

export default router;
