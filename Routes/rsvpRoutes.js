import express from "express";
import Rsvp from "../Models/Rsvp.js";

const router = express.Router();

// Submit RSVP
router.post("/", async (req, res) => {
  try {
    const newRsvp = new Rsvp(req.body);
    await newRsvp.save();
    res.status(201).json({ success: true, message: "RSVP submitted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Get All RSVPs
router.get("/", async (req, res) => {
  try {
    const all = await Rsvp.find().sort({ createdAt: -1 });
    res.json(all);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data" });
  }
});

export default router;
