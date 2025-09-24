const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({
  campaign_id: { type: mongoose.Schema.Types.ObjectId, ref: "Campaign" },
  customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  rating: Number,
  comment: String,
  created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Feedback", FeedbackSchema);
