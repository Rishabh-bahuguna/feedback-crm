const express = require("express");
const router = express.Router();
const Business = require("../models/business");
const axios = require("axios");
require("dotenv").config();

// Create a new business
router.post("/create", async (req, res) => {
  try {
    const business = new Business(req.body);
    await business.save();
    res.json({ success: true, data: business });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});
router.get("/hello", (req, res) => {
  res.json({ success: true, message: "Business route is working" });
});

// Get all businesses
router.get("/", async (req, res) => {
  try {
    const businesses = await Business.find();
    res.json({ success: true, data: businesses });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Send WhatsApp message
router.post("/send-whatsapp", async (req, res) => {
  const { whatsapp_number, customer_phone, message } = req.body;

  try {
    const response = await axios.post(
      process.env.GUPSHUP_API_URL,
      {
        channel: "whatsapp",
        source: whatsapp_number,
        destination: customer_phone,
        message: message,
        message_type: "text",
      },
      {
        headers: { apikey: process.env.GUPSHUP_API_KEY },
      }
    );

    res.json({ success: true, data: response.data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Send Email
router.post("/send-email", async (req, res) => {
  const nodemailer = require("nodemailer");
  const {
    email_from,
    to_email,
    subject,
    text,
    smtp_host,
    smtp_user,
    smtp_pass,
  } = req.body;

  try {
    let transporter = nodemailer.createTransport({
      host: smtp_host,
      port: 587,
      secure: false,
      auth: { user: smtp_user, pass: smtp_pass },
    });

    await transporter.sendMail({
      from: email_from,
      to: to_email,
      subject: subject,
      text: text,
    });

    res.json({ success: true, message: "Email sent successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
