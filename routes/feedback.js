const express = require("express");
const router = express.Router();
const Feedback = require("../models/feedback");

// Submit feedback
router.post("/submit", async (req, res) => {
  const { campaign_id, customer_id, rating, comment } = req.body;

  try {
    const feedback = new Feedback({
      campaign_id,
      customer_id,
      rating,
      comment,
    });
    await feedback.save();

    // Redirect logic
    if (rating >= 4) {
      res.json({ redirect_url: "https://maps.google.com/?q=business" });
    } else {
      res.json({
        redirect_url:
          "https://your-saas.com/feedback-form?customer_id=" + customer_id,
      });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get feedbacks for a campaign
router.get("/campaign/:campaign_id", async (req, res) => {
  try {
    const feedbacks = await Feedback.find({
      campaign_id: req.params.campaign_id,
    });
    res.json({ success: true, data: feedbacks });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
