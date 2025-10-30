import express from "express";
import dotenv from "dotenv";
import transcribeRoutes from "./routes/transcribeRoutes";
import azureRoutes from "./routes/azureRoutes";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api", transcribeRoutes);
app.use("/api", azureRoutes);

export default app;
