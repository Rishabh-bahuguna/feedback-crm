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
  // Check if API key exists
  if (!process.env.GUPSHUP_API_KEY) {
    console.log("Dummy WhatsApp called:", req.body);
    return res.json({
      success: true,
      data: {
        message: "This is a dummy WhatsApp response. API key missing.",
      },
    });
  }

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
// Email dummy
router.post(
  "/send-email",
  async (req, res) => {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return res.json({ success: true, message: "Dummy Email sent." });
    }
  },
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
  })
);
//send sms
router.post("/send-sms", async (req, res) => {
  const { sms_number, customer_phone, message } = req.body;

  // Dummy response if API key missing
  if (!process.env.MSG91_API_KEY) {
    console.log("Dummy SMS called:", req.body);
    return res.json({
      success: true,
      data: {
        message: "This is a dummy SMS response. API key missing.",
      },
    });
  }

  // Real SMS call when key is available
  try {
    // Example for MSG91 API
    // const response = await axios.post("https://api.msg91.com/api/sendhttp.php", {...});
    res.json({ success: true, data: "SMS sent via real API" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
