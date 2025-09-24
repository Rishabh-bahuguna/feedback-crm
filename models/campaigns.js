const mongoose = require("mongoose");

const CampaignSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    business_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
    },
    message_template: { type: String, required: true },
    channels: { type: [String], default: ["whatsapp"] }, // whatsapp, sms, email
    scheduled_at: { type: Date, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Campaign", CampaignSchema);
