import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String }, // URL จาก Cloudinary
    author: { type: String, default: "Admin" }
}, {
    timestamps: true // ✅ ให้ MongoDB สร้าง createdAt และ updatedAt ให้เองอัตโนมัติ
});

export default mongoose.models.Blog || mongoose.model("Blog", BlogSchema);