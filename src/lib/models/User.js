// lib/models/User.js
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, default: "Admin Nutcharee" }, // ✅ เพิ่มฟิลด์ชื่อแสดงผล
    image: { type: String, default: "" },
    public_id: { type: String, default: "" },
    description: { type: String, default: "" },
    phone: { type: String, default: "0629197915" },
    facebook: { type: String, default: "https://www.facebook.com/share/1AiTqGMX48/" },
    line: { type: String, default: "https://lin.ee/tXdZObI" },
    whatsapp: { type: String, default: "https://wa.me/message/NPL2N2PQLC5BJ1" },
    wechat: { type: String, default: "nutchareeproperty" },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", UserSchema);