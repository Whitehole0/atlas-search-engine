import express from "express";
import cors from "cors";
import documentRoutes from "./routes/document.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Atlas Search Engine API is running",
  });
});

app.use("/api/v1/documents", documentRoutes);
app.use(errorHandler);

export default app;
