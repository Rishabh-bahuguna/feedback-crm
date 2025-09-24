const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// --- TEST ROUTE ---
app.get("/test", (req, res) => {
  res.json({ success: true, message: "Backend is working!" });
});

// --- Start server ---
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const businessRoutes = require("./routes/business");
const customerRoutes = require("./routes/customers");
const campaignRoutes = require("./routes/campaigns");
const feedbackRoutes = require("./routes/feedback");

app.use("/api/business", businessRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/feedback", feedbackRoutes);
app.get("/", (req, res) => {
  res.send("🎉 Feedback SaaS Backend is running on Render!");
});
