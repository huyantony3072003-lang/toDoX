import express from 'express';
import taskRouters from './routes/taskRouters.js';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import cors from 'cors';
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const PORT = process.env.PORT || 5001;
const app = express();

// fix __dirname trong ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// middlewares
app.use(express.json());

// CORS
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

// API routes
app.use("/api/tasks", taskRouters);

// Serve frontend in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../../fontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../../fontend/dist/index.html"));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server bắt đầu trên ${PORT}`);
  });
});
