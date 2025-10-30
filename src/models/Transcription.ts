import mongoose, { Document, Schema } from "mongoose";

export interface ITranscription extends Document {
  audioUrl: string;
  transcript: string;
  source: string;
  createdAt: Date;
}

const transcriptionSchema = new Schema<ITranscription>({
  audioUrl: { type: String, required: true, index: true },
  transcript: { type: String, required: true },
  source: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, index: true },
});

export const Transcription = mongoose.model<ITranscription>(
  "Transcription",
  transcriptionSchema
);
