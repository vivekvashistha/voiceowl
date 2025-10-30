import { Request, Response } from "express";
import { Transcription } from "../models/Transcription";

export const transcribeMock = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { audioUrl } = req.body;

    if (!audioUrl) {
      return res.status(400).json({ error: "audioUrl is required" });
    }

    const mockTranscript = `Mock transcription for ${audioUrl}`;
    const transcription = new Transcription({
      audioUrl,
      transcript: mockTranscript,
      source: "mock",
    });

    await transcription.save();
    return res.status(201).json({
      message: "Saved mock transcription",
      data: transcription,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
};
