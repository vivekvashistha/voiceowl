import request from "supertest";
import app from "../src/app";
import mongoose from "mongoose";
import { connectDB } from "../src/config/db";

beforeAll(async () => {
  process.env.MONGO_DB_URI = "mongodb://127.0.0.1:27017/test_db";
  await connectDB(process.env.MONGO_DB_URI);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe("POST /api/transcribe", () => {
  it("should return 400 if audioUrl is missing", async () => {
    const res = await request(app).post("/api/transcribe").send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("audioUrl is required");
  });

  it("should create a mock transcription", async () => {
    const res = await request(app)
      .post("/api/transcribe")
      .send({ audioUrl: "https://example.com/audio.mp3" });
    expect(res.status).toBe(201);
    expect(res.body.data.transcript).toContain("Mock transcription");
  });
});

describe("POST /api/azure-transcription", () => {
  it("should create a mock Azure transcription if no credentials", async () => {
    const res = await request(app)
      .post("/api/azure-transcription")
      .send({ audioUrl: "https://example.com/audio.mp3" });
    expect(res.status).toBe(200);
    expect(res.body.source).toBe("mock-azure");
  });
});
