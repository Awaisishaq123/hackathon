import "dotenv/config"; // Sab se upar hona chahiye
import express from "express";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
    
  console.log(`🚀 Server running on port ${PORT}`);

});