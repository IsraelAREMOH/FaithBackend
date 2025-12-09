import mongoose from "mongoose";

const galleryImageSchema = new mongoose.Schema(
  {
    public_id: { type: String, required: true, unique: true },
    uploader: { type: String, required: true },
    likes: { type: Number, default: 0 },
    url: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const GalleryImage = mongoose.model("GalleryImage", galleryImageSchema);
export default GalleryImage;
