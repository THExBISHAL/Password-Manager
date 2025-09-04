import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import router from "./Router/router.js";

mongoose
  .connect("mongodb+srv://PassMan:PassMan@passman.4ciehax.mongodb.net/")
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", router);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
