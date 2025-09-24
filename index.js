const connectDB = require("./models/database");

// Connect MongoDB
connectDB();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const businessRoutes = require("./routes/business");
const customerRoutes = require("./routes/customers");
const campaignRoutes = require("./routes/campaigns");
const feedbackRoutes = require("./routes/feedback");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/business", businessRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/feedback", feedbackRoutes);

app.get("/", (req, res) => {
  res.send("Feedback SaaS Backend is running!");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
