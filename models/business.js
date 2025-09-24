const mongoose = require("mongoose");

const BusinessSchema = new mongoose.Schema({
  name: String,
  whatsapp_number: String,
  sms_number: String,
  email_from: String,
  smtp_host: String,
  smtp_user: String,
  smtp_pass: String,
});

module.exports = mongoose.model("Business", BusinessSchema);
