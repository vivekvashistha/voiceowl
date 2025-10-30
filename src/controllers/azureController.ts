import { Request, Response } from "express";
import { Transcription } from "../models/Transcription";
import sdk from "microsoft-cognitiveservices-speech-sdk";

export const azureTranscription = async (req: Request, res: Response): Promise<Response | void> => {
  const { audioUrl } = req.body;
  if (!audioUrl) {
    return res.status(400).json({ error: "audioUrl is required" });
  }

  if (!process.env.AZURE_SPEECH_KEY || !process.env.AZURE_REGION) {
    const mockTranscript = `Mock (Azure) transcription for ${audioUrl}`;
    const mock = new Transcription({
      audioUrl,
      transcript: mockTranscript,
      source: "mock-azure",
    });
    await mock.save();
    return res.json({ transcript: mockTranscript, source: "mock-azure", data: mock });
  }

  try {
    const speechConfig = sdk.SpeechConfig.fromSubscription(
      process.env.AZURE_SPEECH_KEY,
      process.env.AZURE_REGION
    );
    speechConfig.speechRecognitionLanguage = "en-US";

    const audioConfig = sdk.AudioConfig.fromStreamInput(sdk.AudioInputStream.createPushStream());
    const recognizer = new sdk.SpeechRecognizer(speechConfig, audioConfig);

    recognizer.recognizeOnceAsync(async (result) => {
      if (result.reason === sdk.ResultReason.RecognizedSpeech) {
        const transcriptText = result.text;

        const transcription = new Transcription({
          audioUrl,
          transcript: transcriptText,
          source: "azure",
        });
        await transcription.save();

        res.json({ transcript: transcriptText, source: "azure", data: transcription });
      } else {
        res.status(500).json({ error: "Azure failed to recognize speech" });
      }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Azure API error" });
  }
};
