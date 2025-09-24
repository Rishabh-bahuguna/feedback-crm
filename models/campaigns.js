const mongoose = require("mongoose");

const CampaignSchema = new mongoose.Schema({
  business_id: { type: mongoose.Schema.Types.ObjectId, ref: "Business" },
  name: String,
  message_template: String,
  channels: [String],
  scheduled_at: Date,
});

module.exports = mongoose.model("Campaign", CampaignSchema);
