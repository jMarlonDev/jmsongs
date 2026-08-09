import express from "express";
import cors from "cors";
import songRoutes from "./routes/songRoutes.js";
import fragmentRoutes from "./routes/fragmentRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/songs", songRoutes);
app.use("/api/fragments", fragmentRoutes);

export default app;