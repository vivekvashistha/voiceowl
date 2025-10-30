import app from "./app";
import { connectDB } from "./config/db";

const PORT = process.env.PORT || 3000;

(async () => {
  await connectDB(process.env.MONGO_DB_URI as string);
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
})();
