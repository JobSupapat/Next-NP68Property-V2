import mongoose from "mongoose";

const HeroSchema = new mongoose.Schema({
    image: { type: String, required: true }, // URL รูปจาก Cloudinary
    public_id: { type: String, required: true }, // ✅ ต้องเพิ่มตัวนี้ไว้ใช้ตอนสั่งลบที่ Cloudinary
    title: { type: String, default: "" },
    accent: { type: String, default: "" },
    suffix: { type: String, default: "" },
    description: { type: String, default: "" },
    order: { type: Number, default: 0 } // ลำดับการแสดงผล
}, { timestamps: true });

export default mongoose.models.Hero || mongoose.model("Hero", HeroSchema);