const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");
const { protect, ministerOnly } = require("../middleware/auth");

// Create complaint (Public - for citizens)
router.post("/", async (req, res) => {
  try {
    const complaint = await Complaint.create(req.body);
    res.status(201).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    console.error("Error creating complaint:", error);
    res.status(500).json({ 
      success: false,
      message: "Server error",
      error: error.message 
    });
  }
});

// Get all complaints (Public - for testing)
router.get("/", async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false,
      message: "Server error" 
    });
  }
});

// Get complaints for minister dashboard
router.get("/minister", protect, ministerOnly, async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false,
      message: "Server error" 
    });
  }
});

// ✅ Get single complaint by ID (with full details)
router.get("/:id", protect, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ 
        success: false,
        message: "Complaint not found" 
      });
    }
    res.json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false,
      message: "Server error" 
    });
  }
});

// ✅ Get complaint by tracking ID
router.get("/tracking/:trackingId", async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ 
      trackingId: req.params.trackingId 
    });
    if (!complaint) {
      return res.status(404).json({ 
        success: false,
        message: "Complaint not found" 
      });
    }
    res.json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false,
      message: "Server error" 
    });
  }
});

// Update complaint status (Minister only)
router.put("/:id/status", protect, ministerOnly, async (req, res) => {
  try {
    const { status, ministerRemarks } = req.body;

    // Validate status
    const validStatuses = ["pending", "approved", "rejected", "resolved"];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ 
        success: false,
        message: "Invalid status. Must be one of: pending, approved, rejected, resolved" 
      });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ 
        success: false,
        message: "Complaint not found" 
      });
    }

    complaint.status = status || complaint.status;
    complaint.ministerRemarks = ministerRemarks || complaint.ministerRemarks;
    
    // If status is 'approved', 'rejected', or 'resolved', set resolved date
    if (status === 'approved' || status === 'rejected' || status === 'resolved') {
      complaint.resolvedDate = new Date();
    }
    
    // If status is changed back to pending, clear resolved date
    if (status === 'pending') {
      complaint.resolvedDate = null;
    }
    
    complaint.updatedAt = Date.now();

    await complaint.save();

    res.json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false,
      message: "Server error" 
    });
  }
});

// Delete complaint (Minister only)
router.delete("/:id", protect, ministerOnly, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ 
        success: false,
        message: "Complaint not found" 
      });
    }

    await complaint.deleteOne();

    res.json({
      success: true,
      message: "Complaint deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false,
      message: "Server error" 
    });
  }
});

module.exports = router;