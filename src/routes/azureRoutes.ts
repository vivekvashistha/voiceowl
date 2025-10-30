import express from "express";
import { azureTranscription } from "../controllers/azureController";

const router = express.Router();
router.post("/azure-transcription", azureTranscription);

export default router;
