# 🎧 Audio Transcription API (TypeScript + Express + MongoDB)

A modular, type-safe REST API for performing **mock** and **Azure-based audio transcriptions**.  
Built with **TypeScript**, **Express**, **Mongoose**, and **Jest** for testing.

---

## 🚀 Features

- Two transcription endpoints:
  - `/api/transcribe` — Mock transcription (for local testing)
  - `/api/azure-transcription` — Azure Speech-to-Text (uses Azure SDK or mocks if credentials missing)
- Modular structure with separated **routes**, **controllers**, and **models**
- MongoDB persistence for all transcriptions
- Fully type-safe via TypeScript
- Jest + Supertest test suite for API validation

---

## 📁 Project Structure

project-root/
│
├── src/
│   ├── config/
│   │   └── db.ts
│   ├── models/
│   │   └── Transcription.ts
│   ├── routes/
│   │   ├── transcribeRoutes.ts
│   │   └── azureRoutes.ts
│   ├── controllers/
│   │   ├── transcribeController.ts
│   │   └── azureController.ts
│   ├── app.ts
│   └── server.ts
│
├── tests/
│   └── transcribe.test.ts
│
├── .env
├── package.json
└── tsconfig.json


---

## ⚙️ Setup Instructions

### Install dependencies

```bash
npm install

### Setup .env 

MONGO_DB_URI=mongodb://127.0.0.1:27017/voiceowl
PORT=3000
# Optional Azure credentials:
# AZURE_SPEECH_KEY=your-key
# AZURE_REGION=your-region

### Run the API in dev
npm run dev

### Run the test
npm test


### Endpoints details

POST /api/transcribe

Body:

{
  "audioUrl": "https://example.com/audio.mp3"
}


Response:

{
  "message": "Saved mock transcription",
  "data": {
    "_id": "654...",
    "audioUrl": "https://example.com/audio.mp3",
    "transcript": "Mock transcription for https://example.com/audio.mp3",
    "source": "mock",
    "createdAt": "2025-10-30T12:00:00Z"
  }
}

POST /api/azure-transcription

Body:

{
  "audioUrl": "https://example.com/audio.mp3"
}


Response (mocked if Azure credentials missing):

{
  "transcript": "Mock (Azure) transcription for https://example.com/audio.mp3",
  "source": "mock-azure",
  "data": {
    "_id": "654...",
    "audioUrl": "https://example.com/audio.mp3",
    "transcript": "Mock (Azure) transcription for https://example.com/audio.mp3",
    "source": "mock-azure",
    "createdAt": "2025-10-30T12:00:00Z"
  }
}

### Explanation of Code Structure

| Folder           | Purpose                                                             |
| ---------------- | ------------------------------------------------------------------- |
| **config/**      | Database connection setup (`db.ts`) for modular connection handling |
| **models/**      | Mongoose schemas and interfaces for consistent type definitions     |
| **controllers/** | Core business logic isolated from routes for cleaner architecture   |
| **routes/**      | Express routers to group API endpoints logically                    |
| **tests/**       | Unit/integration tests using Jest + Supertest                       |
| **server.ts**    | Application entry point — connects DB and launches Express app      |

MongoDB Indexing Notes

Indexes to add for performance:

const transcriptionSchema = new Schema({
  audioUrl: { type: String, required: true, index: true },
  createdAt: { type: Date, default: Date.now, index: true }
});


These indexes allow efficient querying if the system needs to:

Fetch transcriptions by audioUrl

Retrieve recent transcriptions (createdAt)

Consider compound indexes if sorting or filtering becomes complex:

transcriptionSchema.index({ source: 1, createdAt: -1 });



