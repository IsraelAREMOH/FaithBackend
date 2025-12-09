import mongoose from "mongoose";

const RsvpSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String },
    guests: { type: Number, default: 1 },
    attending: { type: String, enum: ["Yes", "No"], default: "Yes" },
  },
  { timestamps: true }
);

export default mongoose.model("Rsvp", RsvpSchema);
