import mongoose from "mongoose";

const PortfolioSchema = new mongoose.Schema({
    description: { type: String, required: true }, // สำหรับข้อความหัวข้อ Expertise...
    images: [String], // Array ของ URL รูปภาพผลงานที่ถูกปรับเป็น 1:1 แล้ว
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Portfolio || mongoose.model("Portfolio", PortfolioSchema);