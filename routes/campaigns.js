const express = require("express");
const router = express.Router();
const Campaign = require("../models/campaigns");

// Create a campaign
router.post("/create", async (req, res) => {
  try {
    const campaign = new Campaign(req.body);
    await campaign.save();
    res.json({ success: true, data: campaign });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all campaigns for a business
router.get("/:business_id", async (req, res) => {
  try {
    const campaigns = await Campaign.find({
      business_id: req.params.business_id,
    });
    res.json({ success: true, data: campaigns });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update a campaign
router.put("/:id", async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ success: true, data: campaign });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Delete a campaign
router.delete("/:id", async (req, res) => {
  try {
    await Campaign.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Campaign deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
