const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
  business_id: { type: mongoose.Schema.Types.ObjectId, ref: "Business" },
  name: String,
  phone: String,
  email: String,
  last_visit: Date,
});

module.exports = mongoose.model("Customer", CustomerSchema);
